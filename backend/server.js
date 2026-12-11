
import express from 'express';
import cors from 'cors';
import { DatabaseSync } from 'node:sqlite';

const app = express();

app.use(cors());
app.use(express.json());

// Create permanent SQLite database
const db = new DatabaseSync('./backend/students.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    rollNo TEXT NOT NULL UNIQUE,
    department TEXT NOT NULL,
    email TEXT NOT NULL
  )
`);

// Home route
app.get('/', (req, res) => {
  res.send('Student Management System API is running!');
});

// Get all students
app.get('/api/students', (req, res) => {
  const students = db.prepare(
    'SELECT * FROM students ORDER BY id DESC'
  ).all();

  res.json(students);
});

// Add student
app.post('/api/students', (req, res) => {
  const { name, rollNo, department, email } = req.body;

  if (!name || !rollNo || !department || !email) {
    return res.status(400).json({
      message: 'Please fill all student details'
    });
  }

  try {
    const result = db.prepare(`
      INSERT INTO students (name, rollNo, department, email)
      VALUES (?, ?, ?, ?)
    `).run(name, rollNo, department, email);

    const student = db.prepare(
      'SELECT * FROM students WHERE id = ?'
    ).get(Number(result.lastInsertRowid));

    res.status(201).json({
      message: 'Student added successfully',
      student
    });
  } catch (error) {
    if (error.code === 'ERR_SQLITE_ERROR') {
      return res.status(409).json({
        message: 'Roll number already exists'
      });
    }

    res.status(500).json({
      message: 'Unable to add student'
    });
  }
});

// Search students
app.get('/api/students/search/:keyword', (req, res) => {
  const keyword = `%${req.params.keyword}%`;

  const students = db.prepare(`
    SELECT * FROM students
    WHERE name LIKE ?
       OR rollNo LIKE ?
       OR department LIKE ?
  `).all(keyword, keyword, keyword);

  res.json(students);
});

// Edit student
app.put('/api/students/:id', (req, res) => {
  const { name, rollNo, department, email } = req.body;
  const id = Number(req.params.id);

  if (!name || !rollNo || !department || !email) {
    return res.status(400).json({
      message: 'All student details are required'
    });
  }

  try {
    const result = db.prepare(`
      UPDATE students
      SET name = ?, rollNo = ?, department = ?, email = ?
      WHERE id = ?
    `).run(name, rollNo, department, email, id);

    if (result.changes === 0) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    const student = db.prepare(
      'SELECT * FROM students WHERE id = ?'
    ).get(id);

    res.json({
      message: 'Student updated successfully',
      student
    });
  } catch (error) {
    if (error.code === 'ERR_SQLITE_ERROR') {
      return res.status(409).json({
        message: 'Roll number already exists'
      });
    }

    res.status(500).json({
      message: 'Unable to update student'
    });
  }
});

// Delete student
app.delete('/api/students/:id', (req, res) => {
  const result = db.prepare(
    'DELETE FROM students WHERE id = ?'
  ).run(Number(req.params.id));

  if (result.changes === 0) {
    return res.status(404).json({
      message: 'Student not found'
    });
  }

  res.json({
    message: 'Student deleted successfully'
  });
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
