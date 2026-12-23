function StudentCard({ student }) {
    return (
        <div className="student-card">
            <div className="student-avatar">
                {student.name.charAt(0).toUpperCase()}
            </div>

            <h3>{student.name}</h3>
            <p>{student.email}</p>
            <p><strong>Course:</strong> {student.course}</p>
            <p><strong>Student ID:</strong> {student.id}</p>
        </div>
    )
}

export default StudentCard