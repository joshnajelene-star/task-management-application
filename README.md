# ✦ TaskFlow — Beautiful Task Management App

A full-stack task management web application with real-time updates, authentication, and a professional dark UI.

---

## 🚀 Quick Start (Local)

### 1. Install & Run Backend

```bash
cd backend
npm install
npm start
```

Server runs at: `http://localhost:5000`

### 2. Open Frontend

Option A — Served by backend (after `npm start`):
→ Open `http://localhost:5000`

Option B — Open directly:
→ Open `frontend/index.html` in your browser  
→ Make sure the API is running at port 5000

### 3. Demo Login
- **Email:** `demo@taskflow.com`  
- **Password:** `demo1234`

---

## 📁 Project Structure

```
taskflow/
├── backend/
│   ├── server.js               # Express + WebSocket server
│   ├── package.json
│   ├── middleware/
│   │   └── auth.js             # JWT auth middleware
│   ├── models/
│   │   └── store.js            # In-memory data store
│   └── routes/
│       ├── auth.js             # Register, Login, Me
│       └── tasks.js            # CRUD + bulk ops
└── frontend/
    └── index.html              # Full SPA (HTML + CSS + JS)
```

---

## 🌟 Features

| Feature | Status |
|---|---|
| User Registration & Login (JWT) | ✅ |
| Create / Edit / Delete Tasks | ✅ |
| Kanban Board View | ✅ |
| List View | ✅ |
| Drag & Drop between columns | ✅ |
| Task priority (High/Medium/Low) | ✅ |
| Due dates with overdue detection | ✅ |
| Progress bar per task | ✅ |
| Tags system | ✅ |
| Real-time WebSocket updates | ✅ |
| Search & Sort & Filter | ✅ |
| Animated background | ✅ |
| Responsive (mobile/tablet) | ✅ |
| Keyboard shortcuts (Ctrl+K) | ✅ |
| Toast notifications | ✅ |

---

## ☁️ Deploy to Railway (Free)

1. Push project to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Set root directory to `backend/`
4. Add environment variable: `JWT_SECRET=your_secret_here`
5. Railway gives you a public URL — update `const API` in `frontend/index.html` with it
6. Deploy frontend to [Netlify](https://netlify.com) (drag & drop `frontend/` folder)

---

## ☁️ Deploy to Render (Free)

1. Create a [Render](https://render.com) account
2. New Web Service → connect GitHub repo
3. Build Command: `cd backend && npm install`
4. Start Command: `cd backend && node server.js`
5. Environment Variable: `JWT_SECRET=your_secret`
6. For frontend: use [Vercel](https://vercel.com) or [Netlify](https://netlify.com)

---

## 🗄️ Add a Real Database (Optional Upgrade)

The app uses **in-memory storage** by default (data resets on restart).  
To persist data, replace `backend/models/store.js` with MongoDB or PostgreSQL.

### MongoDB (mongoose)
```bash
npm install mongoose
```
Add `MONGODB_URI=your_connection_string` to environment variables.

---

## 🔑 Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | 5000 | Server port |
| `JWT_SECRET` | `taskflow_secret_key_2024` | Change in production! |

---

## 📡 API Reference

### Auth
| Method | Endpoint | Body |
|---|---|---|
| POST | `/api/auth/register` | `{name, email, password}` |
| POST | `/api/auth/login` | `{email, password}` |
| GET  | `/api/auth/me` | — (needs Bearer token) |

### Tasks
| Method | Endpoint | Description |
|---|---|---|
| GET    | `/api/tasks` | Get all tasks |
| GET    | `/api/tasks/stats` | Get task statistics |
| POST   | `/api/tasks` | Create task |
| PUT    | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| PATCH  | `/api/tasks/bulk/status` | Bulk status update |

All task routes require `Authorization: Bearer <token>` header.
