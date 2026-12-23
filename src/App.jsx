
import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import StudentList from './components/StudentList'
import './App.css'

function App() {
  const [students, setStudents] = useState([
    {
      id: 'ST001',
      name: 'Abebe Kebede',
      email: 'abebe@example.com',
      course: 'Computer Science'
    },
    {
      id: 'ST002',
      name: 'Sara Ahmed',
      email: 'sara@example.com',
      course: 'Software Engineering'
    },
    {
      id: 'ST003',
      name: 'Dawit Tesfaye',
      email: 'dawit@example.com',
      course: 'Information Technology'
    },
    {
      id: 'ST004',
      name: 'Hana Bekele',
      email: 'hana@example.com',
      course: 'Computer Science'
    },
    {
      id: 'ST005',
      name: 'Meron Alemu',
      email: 'meron@example.com',
      course: 'Data Science'
    },
    {
      id: 'ST006',
      name: 'Yonas Girma',
      email: 'yonas@example.com',
      course: 'Software Engineering'
    }
  ])

  const [search, setSearch] = useState('')

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <Header />

      <main>
        <h2>Our Students</h2>
        <p>Explore our React Bootcamp community.</p>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <p>
          Showing {filteredStudents.length} students
        </p>

        <StudentList students={filteredStudents} />
      </main>
    </div>
  )
}

export default App
