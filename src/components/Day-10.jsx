function StudentList() {
  const students = [
    { id: 1, name: "Rabi Shrestha", course: "BSc CSIT" },
    { id: 2, name: "Sita Sharma", course: "BCA" },
    { id: 3, name: "Ram Thapa", course: "BIT" }
  ];

  return (
    <div>
      <h2>Student List</h2>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;