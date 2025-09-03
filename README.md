# 📝 Full Stack To-Do App

A full-stack **To-Do application** built with **React (frontend)** and **Node.js + Express + MongoDB (backend)**.  
The app supports **user authentication, role-based access control, and CRUD operations** for managing tasks.  

---

## ✨ Features

- 🔐 **Authentication** (JWT-based login & signup)
- 👤 **User-specific todos**
- 🛡️ **Role-based access**
  - Regular users → manage their own todos
  - Admin → view, edit, and delete all todos
- ✍️ **CRUD operations** for tasks (Create, Read, Update, Delete)
- 🔒 Secure password storage with **bcrypt**
- 📦 Persistent storage using **MongoDB**

---

## 📂 Project Structure
```
todo-app/
│── backend/ # Node.js + Express + MongoDB API
│ ├── models/ # Mongoose schemas
│ ├── routes/ # Express routes
│ └── server.js # Main entry point
│
│── frontend/ # React frontend
│ ├── src/ # React components
│ └── public/ # Static files
│
└── README.md
```

---

## 🛠️ Tech Stack

**Frontend**  
- React  
- Fetch API  

**Backend**  
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JWT (JSON Web Token)  
- Bcrypt  

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/todo-app.git
cd todo-app
```

2. Backend setup
```
cd backend
npm install
npm start
```
The server will start on http://localhost:3000

3. Frontend setup
```
cd frontend
npm install
npm start
```

🔮 Future Improvements

🌐 Deployment (Netlify/Vercel for frontend, Render/Heroku for backend)

📊 Admin dashboard with analytics

🔍 Search & filter functionality for todos

📱 Responsive UI with better styling

👩‍💻 Author

Naima — Computer Science student, full-stack developer in progress, and aspiring SaaS founder.
