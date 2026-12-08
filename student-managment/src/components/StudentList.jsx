import { useSelector } from "react-redux";

function StudentList() {

  const students = useSelector(
    (state) => state.students.students
  );

  return (
    <div className="student-list">

      <h2>📋 Student Details</h2>

      <div className="total-card">
        <h3>Total Students</h3>
        <p>{students.length}</p>
      </div>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
            </tr>
          </thead>

          <tbody>

            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
              </tr>
            ))}

            {students.length === 0 && (
              <tr>
                <td colSpan="4">
                  No Students Added Yet
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StudentList;