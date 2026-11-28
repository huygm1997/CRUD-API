# Quản lý sinh viên

## Chạy lần đầu

1. Mở `src/main/resources/sql/quanlysinhvien.sql` trong SQL Server Management Studio và chạy để tạo database, bảng `students` cùng dữ liệu mẫu.
2. Tại PowerShell, đặt mật khẩu SQL Server rồi chạy ứng dụng:

   ```powershell
   $env:DB_PASSWORD = "mat-khau-SQL-Server"
   mvn spring-boot:run
   ```

   Nếu tên đăng nhập SQL Server không phải `sa`, đặt thêm `$env:DB_USERNAME`.
3. Mở trang quản lý tại `http://localhost:8080/student.html`. Các thư viện AdminLTE 4, Bootstrap và Bootstrap Icons được tải từ CDN nên cần kết nối Internet.

## API và Swagger

- `GET /api/students?keyword=...` — danh sách hoặc tìm kiếm theo mã, họ tên, email, số điện thoại.
- `GET /api/students/{id}` — lấy sinh viên theo UUID.
- `POST /api/students` — thêm sinh viên.
- `PUT /api/students/{id}` — cập nhật sinh viên.
- `DELETE /api/students/{id}` — xóa sinh viên.
- Swagger UI: `http://localhost:8080/swagger-ui/index.html`.
