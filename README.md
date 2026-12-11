# 🎓 Student Management System

A web-based Student Management System developed using **React.js, Node.js, Express.js, and SQLite**. This application helps manage student records efficiently through a simple and user-friendly interface.

## 📌 Project Overview

The Student Management System is designed to simplify student record management. It allows users to register students, view registered student details, search records, update existing information, and delete student records.

The application uses React for the frontend, Express.js for backend API services, and SQLite for permanent data storage.

## ✨ Features

- **Student Registration:** Add new student details.
- **View Student Records:** Display all registered students.
- **Edit Student Details:** Update existing student information.
- **Delete Student Records:** Remove student information.
- **Search Functionality:** Search students by name, roll number, or department.
- **SQLite Database:** Store student records persistently.
- **REST API:** Connect frontend and backend operations.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Web page structure |
| CSS3 | Styling and layout |
| Node.js | Backend runtime |
| Express.js | REST API development |
| SQLite | Database management |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
my-react-app/
│
├── backend/
│   ├── server.js
│   └── students.db
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Tejeesh-ch/student-management-system.git
```

### 2. Open the Project Folder

```bash
cd student-management-system
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Backend Server

Open a terminal and execute:

```bash
node backend/server.js
```

Backend server:

`http://localhost:5000`

### 5. Start the React Frontend

Open another terminal and execute:

```bash
npm run dev
```

Open the local Vite URL displayed in the terminal.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Register a student |
| GET | `/api/students/search/:keyword` | Search students |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |

## 💾 Database

SQLite is used to store student information permanently.

The student table contains:

- ID
- Student Name
- Roll Number
- Department
- Email Address

## 👨‍💻 Developer

**Tejeesh-ch**

GitHub: [Tejeesh-ch](https://github.com/Tejeesh-ch)

## 🔗 GitHub Repository

[Student Management System](https://github.com/Tejeesh-ch/student-management-system)

## 🎯 Conclusion

The Student Management System provides a simple and effective solution for managing student records. It demonstrates frontend development, backend API integration, database connectivity, and CRUD operations using modern web technologies.