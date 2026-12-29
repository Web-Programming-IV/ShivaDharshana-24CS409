# Experiment 06 – Connecting Frontend with Backend (Full-Stack Application)

Self-contained MERN stack **Personal Expense Management** project demonstrating full-stack integration between React 19 (Vite), Node.js / Express.js REST APIs, and MongoDB (Mongoose).

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally (`mongodb://127.0.0.1:27017/expense_management`) or MongoDB Atlas

## Setup Instructions

1. **Install dependencies (frontend and backend):**
   ```bash
   npm install
   npm --prefix server install
   ```

2. **Create environment file:**
   Copy `server/.env.example` to `server/.env` and update the placeholder values:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/expense_management
   JWT_SECRET=replace_with_a_long_random_secret
   CLIENT_URL=http://localhost:5173
   ```

3. **Start the backend server (Terminal 1):**
   ```bash
   npm run server
   ```
   Verify backend and MongoDB connectivity at `http://localhost:5000/api/health`.

4. **Start the React frontend (Terminal 2):**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## Available Scripts

- `npm run server` – Start Express backend with watch mode
- `npm run dev` – Start Vite React dev server (proxies `/api` to `:5000`)
- `npm run build` – Build production frontend bundle
- `npm run lint` – Run ESLint checks
