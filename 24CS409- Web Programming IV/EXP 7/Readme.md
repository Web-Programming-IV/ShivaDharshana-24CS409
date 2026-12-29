# EXPERIMENT 07

## Title
Real-Time Web Application using WebSockets

## Aim / Description
To extend the Personal Expense Management MERN application with JWT-authenticated Socket.IO WebSockets so multiple authenticated browser sessions for the same user receive live transaction additions, updates, deletions, activity notifications, and connection status without refreshing.

## Technologies / Software Required
- **Frontend:** React.js (`^19.3.1`), React DOM (`^19.3.1`), React Router DOM (`^7.18.7`), Vite (`^8.4.0`), `socket.io-client` (`^4.8.4`)
- **Backend:** Node.js (v18+ / v24.x), Express.js (`^4.21.2`), Mongoose (`^8.9.5`), `socket.io` (`^4.8.4`), CORS, Cookie Parser, `bcryptjs`, `jsonwebtoken`, `dotenv`
- **Database:** MongoDB Community Server / MongoDB Atlas & MongoDB Compass

## Folder Structure
- [`Program/`](./Program/) – Complete standalone frontend and backend source code including Socket.IO (`server/socket.js`, `src/services/socket.js`, `src/components/ConnectionStatus.jsx`, `src/components/LiveActivityFeed.jsx`, `vite.config.js`, `server/.env.example`, `package.json`, `server/package.json`).
- [`Output/`](./Output/) – Actual application screenshots showing live synchronization, disconnect detection, and room isolation verification.
- [`Real-Time Web Application using WebSockets.docx`](./Real-Time%20Web%20Application%20using%20WebSockets.docx) – Experiment record document.
- [`EXP7 (2).pdf`](./EXP7%20(2).pdf) – Final experiment record PDF.

## Installation & Execution Instructions
See [`Program/README.md`](./Program/README.md) for full details and real-time architecture notes.

1. **Install dependencies (frontend and backend):**
   ```bash
   cd Program
   npm install
   npm --prefix server install
   ```

2. **Configure environment variables:**
   Copy `Program/server/.env.example` to `Program/server/.env` and set your values (never commit `.env`):
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/expense_management
   JWT_SECRET=replace_with_a_long_random_secret
   CLIENT_URL=http://localhost:5173
   ```

3. **Start the Express + Socket.IO backend server (Terminal 1):**
   ```bash
   npm run server
   ```
   Verify server, MongoDB, and Socket.IO readiness at `http://localhost:5000/api/health`.

4. **Start the React frontend (Terminal 2):**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in **two browser tabs/windows**, log in with the same account, and perform Create / Edit / Delete operations in one tab to observe automatic synchronization, the live `Connected` badge, and the Live Activity Feed in both tabs without refreshing. Vite proxies both `/api` and `/socket.io` (`ws: true`) to `http://localhost:5000`.

## Output
Actual screenshots are stored inside [`Output/`](./Output/):
- `fig7_1_dashboard_connected.png` – Socket.IO Connection Status and Live Activity Feed
- `fig7_2_two_tabs_add_sync.png` – Real-Time Create Synchronization
- `fig7_3_two_tabs_edit_sync.png` – Real-Time Update Synchronization
- `fig7_4_two_tabs_delete_sync.png` – Real-Time Delete Synchronization
- `fig7_5_disconnected_status.png` – Connection Status When Backend Stops
- `fig7_6_socket_verification.png` – Authentication and Room Isolation Verification

## Result
Real-time communication was successfully implemented using Socket.IO. Create, update, and delete operations were synchronized across two browser sessions without refreshing, and the connection status and live activity feed worked correctly.

## Record PDF
See [`EXP7 (2).pdf`](./EXP7%20(2).pdf).
