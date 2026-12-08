import { useState } from "react";
import { useDispatch } from "react-redux";
import { addStudent } from "../features/students/studentSlice";

function AddStudent() {

  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !age || !course.trim()) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      age: Number(age),
      course
    };

    dispatch(addStudent(newStudent));

    setName("");
    setAge("");
    setCourse("");
  };

  return (
    <div className="student-form">

      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Student Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button type="submit">
          Add Student
        </button>

      </form>

    </div>
  );
}

export default AddStudent;