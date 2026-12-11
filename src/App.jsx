
import { useState, useEffect } from 'react'
import './App.css'

const API = 'http://localhost:5000/api/students'

function App() {
  const emptyStudent = {
    name: '',
    rollNo: '',
    department: '',
    email: ''
  }

  const [student, setStudent] = useState(emptyStudent)
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Load all students from backend
  const loadStudents = async () => {
    try {
      const response = await fetch(API)

      if (!response.ok) {
        throw new Error('Unable to load students')
      }

      const data = await response.json()
      setStudents(data)
    } catch (error) {
      setMessage('Backend connection failed. Check your server.')
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  // Handle input changes
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    })
  }

  // Register or update student
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const url = editingId
        ? `${API}/${editingId}`
        : API

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Operation failed')
      }

      setMessage(data.message)
      setStudent(emptyStudent)
      setEditingId(null)

      await loadStudents()

    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  // Edit student
  const handleEdit = (item) => {
    setStudent({
      name: item.name,
      rollNo: item.rollNo,
      department: item.department,
      email: item.email
    })

    setEditingId(item.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      setMessage(data.message)
      await loadStudents()

    } catch (error) {
      setMessage(error.message)
    }
  }

  // Reset form
  const handleReset = () => {
    setStudent(emptyStudent)
    setEditingId(null)
    setMessage('')
  }

  // Search students
  const filteredStudents = students.filter((item) => {
    const keyword = search.toLowerCase()

    return (
      String(item.name || '').toLowerCase().includes(keyword) ||
      String(item.rollNo || '').toLowerCase().includes(keyword) ||
      String(item.department || '').toLowerCase().includes(keyword) ||
      String(item.email || '').toLowerCase().includes(keyword)
    )
  })

  return (
    <div className="app">

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>Student Portal</h2>
            <p>Management System</p>
          </div>
        </div>

        <span className="portal-status">
          ● Portal Active
        </span>
      </header>

      <main className="main-container">

        <section className="welcome">
          <p className="subtitle">STUDENT MANAGEMENT SYSTEM</p>
          <h1>Student Registration</h1>
          <p>Enter student details below to register a new student.</p>
        </section>

        <section className="content-grid">

          {/* Registration Form */}
          <div className="form-card">

            <div className="card-heading">
              <div>
                <h2>
                  {editingId ? 'Edit Student' : 'Personal Information'}
                </h2>
                <p>Fill in the required student details.</p>
              </div>

              <span className="step">01</span>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={student.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Roll Number</label>
                <input
                  type="text"
                  name="rollNo"
                  placeholder="Enter roll number"
                  value={student.rollNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Department</label>
                <select
                  name="department"
                  value={student.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select department</option>
                  <option value="CSE">Computer Science Engineering</option>
                  <option value="CSE (AI & ML)">CSE (AI & ML)</option>
                  <option value="ECE">Electronics and Communication</option>
                  <option value="EEE">Electrical Engineering</option>
                  <option value="IT">Information Technology</option>
                  <option value="MECH">Mechanical Engineering</option>
                  <option value="CIVIL">Civil Engineering</option>
                </select>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={student.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="button-group">
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading
                    ? 'Please wait...'
                    : editingId
                      ? 'Update Student'
                      : 'Register Student →'}
                </button>

                <button
                  type="button"
                  className="reset-btn"
                  onClick={handleReset}
                >
                  Reset
                </button>
              </div>

            </form>

            {message && (
              <p className="status-message">{message}</p>
            )}

          </div>

          {/* Student Profile */}
          <div className="details-card">

            <div className="card-heading">
              <div>
                <h2>Student Profile</h2>
                <p>Registration information</p>
              </div>

              <span className="profile-icon">♙</span>
            </div>

            {students.length > 0 ? (
              <div className="profile-content">
                <div className="avatar">
                  {students[students.length - 1].name
                    ?.charAt(0).toUpperCase()}
                </div>

                <h3>
                  {students[students.length - 1].name}
                </h3>

                <p>
                  Roll No: {students[students.length - 1].rollNo}
                </p>

                <p>
                  {students[students.length - 1].department}
                </p>

                <p>
                  {students[students.length - 1].email}
                </p>

                <h3>Total Registered: {students.length}</h3>
              </div>
            ) : (
              <div className="profile-content">
                <div className="avatar">♙</div>
                <h3>No Student Registered</h3>
                <p>
                  Submit the registration form to view student information here.
                </p>
              </div>
            )}

          </div>

        </section>

        {/* All Student Records */}
        <section className="records-section">

          <div className="records-heading">
            <div>
              <h2>All Student Records</h2>
              <p>View and manage registered students.</p>
            </div>

            <h3>Total: {students.length}</h3>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search by name, roll number, department or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.rollNo}</td>
                      <td>{item.department}</td>
                      <td>{item.email}</td>

                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">
                      No student records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

      </main>
    </div>
  )
}

export default App
