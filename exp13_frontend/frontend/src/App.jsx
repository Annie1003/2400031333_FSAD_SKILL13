import { useState } from "react";
import AddStudent from "./components/AddStudent.jsx";
import StudentList from "./components/StudentList.jsx";

function App() 
{
  const [refresh, setRefresh] = useState(false);

  const reload = () => 
  {
    setRefresh(!refresh);
  };

  return (
    <div>
      <AddStudent reload={reload} />
      <StudentList refresh={refresh} />
    </div>
  );
}

export default App;