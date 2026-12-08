import AddStudent from "./components/AddStudent";

import StudentList from "./components/StudentList";
import "./App.css";

function App() {

  return (
    <div>

      <h1>Student Management System</h1>

      <AddStudent />

      <hr />

      <StudentList />

    </div>
  );
}

export default App;