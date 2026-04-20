# 📝 Task Manager API

A simple **Task Manager REST API** built with **Node.js, Express, MongoDB, and JWT authentication**.  
Users can register, log in, and manage their tasks securely.

---

## 🚀 Features
- User Registration (`/api/auth/register`)
- User Login with JWT (`/api/auth/login`)
- Protected Routes using JWT Middleware
- CRUD Operations for Tasks:
  - Create Task
  - Get All Tasks (user-specific)
  - Update Task
  - Delete Task
  - Toggle Task Completion (`PATCH /api/tasks/:id/toggle`)

---

## 🛠️ Tech Stack
- **Node.js** + **Express** — server and routing
- **MongoDB** + **Mongoose** — database and schema modeling
- **bcrypt** — password hashing
- **jsonwebtoken (JWT)** — authentication
- **dotenv** — environment variables

---

## ⚙️ Setup & Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd Task_Manager_API


---

This README gives you a professional project overview, setup instructions, and endpoint documentation.  

👉 Do you want me to also add a **“Future Improvements”** section (like pagination, filtering tasks, role-based auth) so it looks even more polished for GitHub?
