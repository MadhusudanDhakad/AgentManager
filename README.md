# 🧑‍💼 AgentManager

AgentManager is a **MERN Stack web application** that helps Admins manage agents, upload leads via CSV files, and automatically assign tasks to agents in a round-robin fashion.  
Agents can log in, view, and manage only their own assigned tasks.

---

## 🚀 Features

### 👨‍💻 Admin Panel
- Secure **JWT-based login**.
- Add, edit, or view agents.
- Upload CSV files containing leads/tasks.
- Automatically distribute leads to active agents.
- View and manage all assigned tasks.

### 🧍‍♂️ Agent Panel
- Login as an agent.
- View only tasks assigned to the logged-in agent.
- Track task status (Assigned, Completed, etc.).

### ⚙️ Backend
- Built with **Node.js + Express.js + MongoDB**.
- Organized routes for `/auth`, `/agents`, `/tasks`, `/upload`, `/leads`.
- Uses `multer` and `csv-parser` for file uploads.
- `.env` file for environment variables.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React.js (Vite / CRA) |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT (JSON Web Token) |
| File Upload | Multer + CSV Parser |

---

## 📦 Installation and Setup

Follow these steps to run the project locally:

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/AgentManager.git
cd AgentManager
