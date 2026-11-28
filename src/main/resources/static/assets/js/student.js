document.addEventListener("DOMContentLoaded", () => {
    const apiUrl = "/api/students";
    const tableBody = document.getElementById("student-table-body");
    const keywordInput = document.getElementById("keyword");
    const errorMessage = document.getElementById("error-message");
    const formError = document.getElementById("form-error");
    const form = document.getElementById("student-form");
    const modalElement = document.getElementById("student-modal");
    const modal = new bootstrap.Modal(modalElement);
    let editingId = null;
    let searchTimeout;

    function showTableMessage(message) {
        tableBody.replaceChildren();
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 6;
        cell.className = "text-center text-secondary";
        cell.textContent = message;
        row.appendChild(cell);
        tableBody.appendChild(row);
    }

    function addCell(row, value) {
        const cell = document.createElement("td");
        cell.textContent = value ?? "";
        row.appendChild(cell);
    }

    function renderStudents(students) {
        tableBody.replaceChildren();
        if (students.length === 0) {
            showTableMessage("Không có sinh viên phù hợp.");
            return;
        }

        students.forEach((student) => {
            const row = document.createElement("tr");
            addCell(row, student.studentCode);
            addCell(row, student.fullName);
            addCell(row, student.email);
            addCell(row, student.phone);
            addCell(row, student.className);

            const actions = document.createElement("td");
            actions.className = "text-end text-nowrap";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "btn btn-sm btn-warning me-1";
            editButton.innerHTML = '<i class="bi bi-pencil-square"></i> Sửa';
            editButton.addEventListener("click", () => openForm(student));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "btn btn-sm btn-danger";
            deleteButton.innerHTML = '<i class="bi bi-trash"></i> Xóa';
            deleteButton.addEventListener("click", () => deleteStudent(student));

            actions.append(editButton, deleteButton);
            row.appendChild(actions);
            tableBody.appendChild(row);
        });
    }

    async function loadStudents() {
        errorMessage.classList.add("d-none");
        showTableMessage("Đang tải dữ liệu...");
        const keyword = keywordInput.value.trim();
        const url = keyword ? `${apiUrl}?keyword=${encodeURIComponent(keyword)}` : apiUrl;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Không thể tải danh sách (HTTP ${response.status}).`);
            }
            renderStudents(await response.json());
        } catch (error) {
            showTableMessage("Không thể tải dữ liệu.");
            errorMessage.textContent = error.message;
            errorMessage.classList.remove("d-none");
        }
    }

    function openForm(student) {
        form.reset();
        formError.classList.add("d-none");
        editingId = student?.id ?? null;
        document.getElementById("student-modal-title").textContent =
            editingId ? "Cập nhật sinh viên" : "Thêm sinh viên";

        if (student) {
            for (const [key, value] of Object.entries({
                studentCode: student.studentCode,
                fullName: student.fullName,
                email: student.email,
                phone: student.phone,
                className: student.className
            })) {
                form.elements[key].value = value ?? "";
            }
        }

        modal.show();
    }

    async function saveStudent(event) {
        event.preventDefault();
        formError.classList.add("d-none");

        const student = Object.fromEntries(new FormData(form));
        const url = editingId ? `${apiUrl}/${encodeURIComponent(editingId)}` : apiUrl;

        try {
            const response = await fetch(url, {
                method: editingId ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(student)
            });
            if (!response.ok) {
                throw new Error(`Không thể lưu sinh viên (HTTP ${response.status}).`);
            }

            modal.hide();
            await loadStudents();
        } catch (error) {
            formError.textContent = error.message;
            formError.classList.remove("d-none");
        }
    }

    async function deleteStudent(student) {
        if (!window.confirm(`Bạn có chắc muốn xóa sinh viên ${student.fullName}?`)) {
            return;
        }

        try {
            const response = await fetch(`${apiUrl}/${encodeURIComponent(student.id)}`, {
                method: "DELETE"
            });
            if (!response.ok) {
                throw new Error(`Không thể xóa sinh viên (HTTP ${response.status}).`);
            }
            await loadStudents();
        } catch (error) {
            errorMessage.textContent = error.message;
            errorMessage.classList.remove("d-none");
        }
    }

    document.getElementById("add-student").addEventListener("click", () => openForm());
    document.getElementById("refresh-students").addEventListener("click", loadStudents);
    keywordInput.addEventListener("input", () => {
        window.clearTimeout(searchTimeout);
        searchTimeout = window.setTimeout(loadStudents, 250);
    });
    form.addEventListener("submit", saveStudent);
    modalElement.addEventListener("hidden.bs.modal", () => {
        editingId = null;
        form.reset();
    });

    loadStudents();
});
