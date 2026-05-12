# Arya Naik - Full Stack Developer Portfolio

A modern, premium-quality full-stack developer portfolio website built with React.js (Vite), Tailwind CSS, Framer Motion, and a Node.js + Express + MongoDB backend.

## Features

- **Stunning UI/UX:** Built with Tailwind CSS, custom glassmorphism effects, gradient borders, and dark/light mode integration.
- **Smooth Animations:** Framer Motion enables dynamic scroll animations, page transitions, and interactive hover effects.
- **Interactive Particle Background:** Powered by `@tsparticles/react` for a futuristic tech aesthetic.
- **Full Stack Architecture:** A robust React frontend connected to an Express.js backend API with MongoDB for data persistence.
- **Admin Dashboard:** Secure JWT-protected admin area to view contact messages and manage projects.
- **Resume Viewer:** Built-in PDF resume viewing and download capabilities.
- **Contact System:** Functional contact form that saves to the database and can send emails via Nodemailer.

## Tech Stack

### Frontend
- **React.js** (initialized with Vite)
- **Tailwind CSS** (for styling and glassmorphism utilities)
- **Framer Motion** (for advanced animations)
- **React Router** (for SPA navigation)
- **Axios** (for API communication)
- **tsParticles** (for the interactive background)

### Backend
- **Node.js & Express.js** (Server framework)
- **MongoDB & Mongoose** (Database and ODM)
- **JSON Web Tokens (JWT)** (Authentication)
- **Nodemailer** (Email functionality)

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Cluster URI

### Installation

1. Clone the repository
2. Install Backend Dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Set up Backend Environment Variables:
   Create a `.env` file in the `/backend` directory based on `.env.example`:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```
4. Install Frontend Dependencies:
   ```bash
   cd frontend
   npm install
   ```

### Running Locally

You will need two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
node server.js
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Deployment Guide

### Deploying the Backend (e.g., Render, Railway)
1. Push your code to GitHub.
2. Connect your repository to a service like Render or Railway.
3. Set the root directory to `backend`.
4. Set the build command to `npm install` and the start command to `node server.js`.
5. Add all your environment variables (`MONGO_URI`, `JWT_SECRET`, etc.) in the deployment dashboard.

### Deploying the Frontend (e.g., Vercel, Netlify)
1. Connect the repository to Vercel/Netlify.
2. Set the root directory to `frontend`.
3. The build command should be `npm run build` and output directory `dist`.
4. Add environment variables if necessary (e.g., `VITE_API_URL` if you extract the base URL).
5. Ensure rewrites are configured for React Router SPA (Vercel does this automatically for Vite projects).

## Structure
```
├── backend/
│   ├── models/       # Mongoose Schemas (User, Project, Message)
│   ├── routes/       # Express API Endpoints
│   ├── middleware/   # JWT Auth Verification
│   └── server.js     # Entry point
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI Elements (Hero, Skills, Projects...)
    │   ├── context/     # Theme Context
    │   ├── pages/       # Route Pages (AdminDashboard, ResumeViewer)
    │   ├── App.jsx      # Main Application Router
    │   └── index.css    # Global Tailwind and custom CSS
    └── tailwind.config.js
```
