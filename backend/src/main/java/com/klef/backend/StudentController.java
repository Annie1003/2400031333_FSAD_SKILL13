package com.klef.backend;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "*")
public class StudentController 
{
    @Autowired
    private StudentService studentService;

    @PostMapping
    public ResponseEntity<Student> addStudent(@RequestBody Student student) 
    {
        return ResponseEntity.ok(studentService.addStudent(student));
    }

    @GetMapping
    public List<Student> getAllStudents() 
    {
        return studentService.getAllStudents();
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable int id, @RequestBody Student student) 
    {
        Student updated = studentService.updateStudent(id, student);
        if (updated == null) 
        {
            return ResponseEntity.badRequest().body("Student Not Found");
        }
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable int id) 
    {
        studentService.deleteStudent(id);
        return ResponseEntity.ok("Student Deleted Successfully");
    }
}