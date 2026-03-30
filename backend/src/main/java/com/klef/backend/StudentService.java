package com.klef.backend;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentService 
{
    @Autowired
    private StudentRepository studentRepository;

    public Student addStudent(Student student) 
    {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() 
    {
        return studentRepository.findAll();
    }

    public Student updateStudent(int id, Student newStudent) 
    {
        Student student = studentRepository.findById(id).orElse(null);

        if (student != null) 
        {
            student.setName(newStudent.getName());
            student.setEmail(newStudent.getEmail());
            student.setCourse(newStudent.getCourse());
            return studentRepository.save(student);
        }

        return null;
    }

    public void deleteStudent(int id) 
    {
        studentRepository.deleteById(id);
    }
}