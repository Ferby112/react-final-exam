import { useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

function App() {
  // Main state: the list of all student records
  const [students, setStudents] = useState([]);

  // Add a student (called by StudentForm through props)
  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  // Delete one student by its unique id
  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  // Clear all records
  const clearStudents = () => {
    if (students.length === 0) return;
    if (window.confirm("Delete all student records?")) {
      setStudents([]);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Information</h1>
        <p>Add, view, and manage student records.</p>
      </header>

      <main className="app-main">
        <StudentForm onAddStudent={addStudent} students={students} />
        <StudentList
          students={students}
          onDeleteStudent={deleteStudent}
          onClearAll={clearStudents}
        />
      </main>
    </div>
  );
}

export default App;
