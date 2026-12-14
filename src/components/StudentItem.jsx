function StudentItem({ student, onDelete }) {
  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.studentId}</td>
      <td>{student.course}</td>
      <td>
        <button
          className="btn btn-small btn-danger"
          onClick={() => onDelete(student.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default StudentItem;
