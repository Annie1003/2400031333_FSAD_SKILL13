import { useEffect, useState } from "react";
import axios from "axios";

function StudentList({ refresh }) 
{
  const [students, setStudents] = useState([]);

  const loadStudents = () => 
  {
    axios.get("http://localhost:8084/students")
      .then((res) => setStudents(res.data));
  };

  useEffect(() => {
    loadStudents();
  }, [refresh]);

  const deleteStudent = (id) => 
  {
    axios.delete(`http://localhost:8084/students/${id}`)
      .then(() => loadStudents());
  };

  return (
    <div>
      <h1>Student List</h1>

      {students.map((student) => (
        <div key={student.id}>
          {student.name} - {student.course}
          <button onClick={() => deleteStudent(student.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;