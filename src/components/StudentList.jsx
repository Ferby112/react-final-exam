import StudentItem from "./StudentItem.jsx";

function StudentList({ students, onDeleteStudent, onClearAll }) {
  return (
    <section className="card student-list">
      <div className="list-header">
        <h2>Student records ({students.length})</h2>
        <button
          className="btn btn-danger"
          onClick={onClearAll}
          disabled={students.length === 0}
        >
          Clear all
        </button>
      </div>

      {students.length === 0 ? (
        <p className="empty">No students yet. Add one using the form.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Student ID</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <StudentItem
                  key={student.id}
                  student={student}
                  onDelete={onDeleteStudent}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
