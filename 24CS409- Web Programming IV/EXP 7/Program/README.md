# Experiment 07 – Real-Time Web Application using WebSockets

Self-contained MERN stack **Personal Expense Management** project extended with **Socket.IO** for real-time, JWT-authenticated transaction synchronization across multiple browser tabs/sessions belonging to the same user.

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

3. **Start the backend Express + Socket.IO server (Terminal 1):**
   ```bash
   npm run server
   ```
   Verify server, MongoDB, and Socket.IO readiness at `http://localhost:5000/api/health`.

4. **Start the React frontend (Terminal 2):**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in **two browser tabs/windows**, log in with the same account, and perform Create / Edit / Delete operations in one tab to observe automatic synchronization, the live `Connected` status badge, and the Live Activity Feed in both tabs without refreshing.

## Real-Time Architecture

- **JWT Handshake Auth (`server/socket.js`)**: Verifies the HTTP-only `token` cookie before allowing a Socket.IO connection.
- **User-Specific Rooms**: Joins each socket to `user:<userId>`; financial events are never broadcast globally.
- **Events**: `transaction:created`, `transaction:updated`, and `transaction:deleted` emitted after MongoDB persistence succeeds.
- **Frontend Service (`src/services/socket.js`)**: Singleton Socket.IO client with automatic reconnection and clean disconnect on logout.
- **Vite Proxy (`vite.config.js`)**: Proxies `/api` and `/socket.io` (`ws: true`) to `http://localhost:5000`.
