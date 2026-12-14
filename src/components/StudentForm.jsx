import { useState } from "react";

function StudentForm({ onAddStudent, students }) {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanId = studentId.trim();
    const cleanCourse = course.trim();

    if (!cleanName || !cleanId || !cleanCourse) {
      setError("Please fill in the name, student ID, and course.");
      return;
    }

    const duplicate = students.some((s) => s.studentId === cleanId);
    if (duplicate) {
      setError(`Student ID ${cleanId} already exists.`);
      return;
    }

    onAddStudent({ name: cleanName, studentId: cleanId, course: cleanCourse });

    // Reset the form
    setName("");
    setStudentId("");
    setCourse("");
    setError("");
  };

  return (
    <form className="card student-form" onSubmit={handleSubmit}>
      <h2>Add student</h2>

      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        placeholder="e.g. Maria Santos"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="studentId">Student ID</label>
      <input
        id="studentId"
        type="text"
        placeholder="e.g. 2024-00123"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      />

      <label htmlFor="course">Course</label>
      <input
        id="course"
        type="text"
        placeholder="e.g. BS Information Technology"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button type="submit" className="btn btn-primary">
        Add student
      </button>
    </form>
  );
}

export default StudentForm;
