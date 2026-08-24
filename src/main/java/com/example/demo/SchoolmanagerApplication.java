package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@SpringBootApplication
@RestController
@RequestMapping("/api")
public class SchoolmanagerApplication {

    public static void main(String[] args) {
        SpringApplication.run(SchoolmanagerApplication.class, args);
    }

    // Bài 1: Tạo Spring Boot REST API đơn giản (Hello API)
    // URL: http://localhost:8080/api/hello
    @GetMapping("/hello")
    public String hello() {
        return "Hello Spring Boot API";
    }

    // Bài 2: API với Path Variable
    // URL: http://localhost:8080/api/student/10
    @GetMapping("/student/{id}")
    public String getStudent(@PathVariable int id) {
        return "Sinh viên có mã: " + id;
    }

    // Bài 3a: API nhận tham số (RequestParam - 1 tham số)
    // URL: http://localhost:8080/api/student?name=Nam
    @GetMapping("/student")
    public String greet(@RequestParam String name) {
        return "Xin chào " + name;
    }

    // Bài 3b: API nhận tham số (RequestParam - Nhiều tham số & Default Value)
    // URL: http://localhost:8080/api/searchStudent?name=Nam&age=20
    @GetMapping("/searchStudent")
    public String searchStudent(@RequestParam String name, 
                                @RequestParam(defaultValue = "1") int age) {
        return "Tên: " + name + ", tuổi: " + age;
    }

    // Bài 4a: Trả về JSON Object
    // URL: http://localhost:8080/api/student1
    @GetMapping("/student1")
    public Student getStudent1() {
        return new Student(1, "nguyễn văn a", 20);
    }

    // Bài 4b: Trả về danh sách (List)
    // URL: http://localhost:8080/api/studentAll
    @GetMapping("/studentAll")
    public List<Student> getStudents() {
        List<Student> list = new ArrayList<>();
        list.add(new Student(1, "A", 20));
        list.add(new Student(2, "B", 22));
        return list;
    }

    // Bài 5: RequestHeader - Dữ liệu nằm trong Header
    // URL: http://localhost:8080/api/getstudent1
    @GetMapping("/getstudent1")
    public String getStudentsHeader(@RequestHeader("Authorization") String authorization) {
        return "Authorization - " + authorization;
    }
}
