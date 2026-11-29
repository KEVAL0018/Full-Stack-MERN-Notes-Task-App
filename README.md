# NoteFlow – Smart Notes Workspace

> **A modern, production-ready, full-stack MERN Notes Management and Productivity Workspace with real MongoDB database integration, JWT authentication, Notion-inspired UI, and complete CRUD functionality.**

[![MERN Stack](https://img.shields.io/badge/Stack-MongoDB%20%7C%20Express%20%7C%20React%20%7C%20Node-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Vite](https://img.shields.io/badge/Frontend-Vite%20%2B%20React%2019-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

---

## 📖 1. Project Introduction

**NoteFlow** is a modern, Notion-inspired productivity workspace built from the ground up on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Designed for software developers, students, researchers, and knowledge workers, NoteFlow delivers an intuitive, fast, and feature-rich environment to capture thoughts, manage complex tasks, categorize notes with color palettes and custom tags, and organize active projects.

### Core Value Highlights:
- **Real Full-Stack Architecture**: Not a mock demo. Built with a connected MongoDB database and secure RESTful APIs.
- **Strict User Isolation**: Every note is securely bound to its owner via JWT token verification and MongoDB user queries.
- **Notion-Inspired Aesthetics**: Minimalist, distraction-free cards, soft pastel color palettes, smooth hover animations, and dark/light mode toggles.
- **Instant Search & Multi-Criteria Filtering**: Filter in real time by title, content, custom tags, and priority levels.

---

## ✨ 2. Key Features

### 🔐 Authentication & Security
- **User Registration & Login**: Full name, email, password hashing with `bcryptjs`.
- **JWT Authentication**: Secure Bearer tokens with 30-day expiration stored in local storage and sent via Axios request interceptors.
- **Password Visibility Toggle**: Interactive eye toggle for password inputs.
- **Protected Routing**: Unauthorized requests automatically redirect to `/login`.
- **Data Isolation**: Users can never view, update, or delete another user's notes.

### 📝 Notes Management (CRUD)
- **Create**: Modal-based editor with title, rich markdown/text body, 8 pastel colors, custom tags, priorities, and pin/favorite toggles.
- **Read**: Grid and List views with responsive card layouts, word/character counts, and relative timestamps (e.g., "5 mins ago", "Yesterday").
- **Update**: In-place editing of note title, content, color, tags, priority, pinned, and favorite status.
- **Delete (Soft Delete)**: Moves notes to Trash to prevent accidental deletion.
- **Restore**: Easily recover notes from Trash or Archive back into the active workspace.
- **Permanent Purge**: Permanently delete notes from MongoDB with a safety confirmation dialog.
- **Empty Trash**: One-click purge of all soft-deleted notes.

### 📌 Organization & Productivity
- **Pinned Notes**: Highlights top priorities at the very top of your dashboard.
- **Favorites Vault**: One-click star toggle for rapid access to critical notes.
- **Archiving**: Neatly hide completed reference notes without deleting them.
- **Tags & Categories**: Default tags (`Personal`, `Work`, `Study`, `Ideas`, `Important`, `Projects`) plus custom user tags.
- **Priorities**: Visual badges for `Low` (Green), `Medium` (Yellow), and `High` (Red).

### 🔍 Search & Filtering
- **Real-Time Live Search**: Debounced search across titles, content, and tags.
- **Filter Pills**: Quick-filter by tags or priority.
- **Flexible Sorting**: Sort by *Newest First*, *Oldest First*, *Recently Updated*, or *Alphabetical (A-Z)*.
- **Clear Filters**: Instant reset button with intuitive empty states.

### 🎨 Design & Polish
- **Dark Mode & Light Mode**: Instant toggle with persistence in user profile and localStorage.
- **Toast Notifications**: Non-intrusive feedback for creations, updates, deletes, and warnings.
- **Loading Skeletons**: Smooth pulse animation placeholders preventing layout shifts.
- **Fully Responsive**: Seamless layout on Desktop, Tablet, and Mobile devices with drawer navigation.

---

## 🛠️ 3. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19 (Vite), Tailwind CSS v4, React Router DOM v7, Axios, Lucide React Icons |
| **Backend** | Node.js, Express.js, RESTful Architecture, JSON Web Tokens (JWT), bcryptjs, dotenv, CORS |
| **Database** | MongoDB Atlas / Local MongoDB 8.x, Mongoose ODM with indexing & schema validation |
| **Deployment** | Vercel (Frontend), Render / Railway (Backend), MongoDB Atlas (Cloud Database) |

---

## 📂 4. Project Folder Structure

```
noteflow/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── DeleteConfirmModal.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── NoteCard.jsx
│   │   │   ├── NoteEditorModal.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── SkeletonLoader.jsx
│   │   │   ├── StatsBar.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   ├── ThemeContext.jsx
│   │   │   └── ToastContext.jsx
│   │   ├── hooks/
│   │   │   └── useDebounce.js
│   │   ├── layouts/
│   │   │   └── AppLayout.jsx
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   ├── NotesPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── noteService.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   └── dateFormatter.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── noteController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Note.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── noteRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── test-api.js
│
├── .gitignore
├── package.json
├── render.yaml
└── README.md
```

---

## 🚀 5. Installation & Local Setup

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **MongoDB** (Local MongoDB instance or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/noteflow.git
cd noteflow
```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Configure your `.env` variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/noteflow
   JWT_SECRET=your_super_secret_jwt_key_here
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```
5. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server will run on `http://localhost:5000`.*

### 3. Frontend Setup
1. In a separate terminal, navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Configure your `.env` variables:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
5. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:5173`.*

---

## ☁️ 6. MongoDB Atlas Setup Guide

To connect NoteFlow to a cloud-hosted MongoDB Atlas database:

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new project and build a free **M0 Sandbox Cluster**.
3. **Database Access**: Under *Security -> Database Access*, create a database user (e.g. `noteflow_admin`) with password authentication.
4. **Network Access**: Under *Security -> Network Access*, click **Add IP Address** and choose **Allow Access from Anywhere** (`0.0.0.0/0`) or whitelist your server IP.
5. **Connection String**: Click **Connect -> Drivers -> Node.js** and copy your URI:
   ```
   mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/noteflow?retryWrites=true&w=majority
   ```
6. Paste this URI into `backend/.env` under `MONGO_URI`.

---

## 📡 7. RESTful API Documentation

### Base URL: `/api`

### Authentication Endpoints (`/api/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new user account | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT | Public |
| `GET` | `/api/auth/me` | Fetch authenticated user profile | Private (Bearer Token) |
| `PUT` | `/api/auth/profile` | Update user name / change password | Private (Bearer Token) |

### Notes Endpoints (`/api/notes`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/notes` | Get notes (supports `filter`, `tag`, `priority`, `search`, `sort`) | Private |
| `POST` | `/api/notes` | Create a new note | Private |
| `GET` | `/api/notes/stats` | Get workspace dashboard analytics & tag counts | Private |
| `GET` | `/api/notes/:id` | Get single note by ID | Private |
| `PUT` | `/api/notes/:id` | Update note details | Private |
| `DELETE` | `/api/notes/:id` | Soft-delete note (move to Trash) | Private |
| `PATCH` | `/api/notes/:id/favorite` | Toggle favorite status | Private |
| `PATCH` | `/api/notes/:id/pin` | Toggle pin to top | Private |
| `PATCH` | `/api/notes/:id/archive` | Toggle archive status | Private |
| `PATCH` | `/api/notes/:id/restore` | Restore note from Trash or Archive | Private |
| `DELETE` | `/api/notes/:id/permanent` | Permanently remove note from MongoDB | Private |
| `DELETE` | `/api/notes/trash/empty` | Empty all notes currently in Trash | Private |

---

## 🧪 8. Automated Integration Testing

NoteFlow comes equipped with a comprehensive backend integration test script (`backend/test-api.js`) verifying 16 critical endpoints and database operations:

Run tests with:
```bash
npm run test:backend
```

### Test Suite Output:
```
=== Starting NoteFlow Backend API Integration Tests ===
[Server] NoteFlow Backend running in development mode on port 5000
[Database] MongoDB Connected: 127.0.0.1
1. Health check: PASS
2. Register user: PASS
3. Login user: PASS
4. Get /me: PASS
5. Update profile: PASS
6. Create Note: PASS
7. Get Notes: PASS
8. Update Note: PASS
9. Toggle Favorite: PASS
10. Toggle Pin: PASS
11. Toggle Archive: PASS
12. Restore Note: PASS
13. Soft Delete Note (Trash): PASS
14. Filter Trash: PASS
15. Stats endpoint: PASS
16. Permanent delete: PASS
=== All 16 Backend API Tests Passed Successfully! ===
```

---

## 🚢 9. Deployment Guide

### Deploying Frontend to Vercel
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New -> Project**.
3. Select your repository.
4. Set **Root Directory** to `frontend`.
5. Under **Environment Variables**, add:
   - `VITE_API_URL`: Your live backend API URL (e.g. `https://noteflow-api.onrender.com/api`)
6. Deploy! The included `frontend/vercel.json` automatically configures client-side routing.

### Deploying Backend to Render
1. Sign in to [Render](https://render.com) and click **New -> Web Service**.
2. Connect your GitHub repository.
3. Configure the service:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Under **Environment Variables**, configure:
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A strong 64-character secret
   - `CLIENT_URL`: Your live Vercel frontend URL
5. Deploy!

---

## 📸 10. Application Preview & UI Walkthrough

| Screen | Description |
| :--- | :--- |
| **Workspace Dashboard** | Real-time analytics counter cards, pinned notes section, active filter bar, and responsive note card grid. |
| **Modal Note Editor** | Distraction-free editing canvas with color picker, tag pills, priority selector, and live word/character counts. |
| **Favorites & Archive** | Isolated spaces to keep your immediate priorities close and archived references clean. |
| **Trash Bin** | Safe two-step recovery system with soft delete, restore, and permanent purge confirmation dialogs. |
| **Settings & Profile** | User avatar overview, name editor, secure password change form, and dark/light mode toggle. |

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Developed with ❤️ for clean architecture and peak productivity.
#   F u l l - S t a c k - M E R N - N o t e s - T a s k - A p p  
 