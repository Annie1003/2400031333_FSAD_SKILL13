import { useState } from "react";
import axios from "axios";

function AddStudent({ reload }) 
{
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => 
  {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const addStudent = () => 
  {
    axios.post("http://localhost:8084/students", student)
      .then(() => {
        setStudent({ name: "", email: "", course: "" });
        reload();
      });
  };

  return (
    <div>
      <h1>Add Student</h1>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="email"
        placeholder="Enter Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={student.course}
        onChange={handleChange}
      />

      <button onClick={addStudent}>Add</button>
    </div>
  );
}

export default AddStudent;