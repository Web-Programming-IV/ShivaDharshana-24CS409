# EXPERIMENT 01

## Title
Introduction to MERN Stack (Personal Expense Management Setup)

## Aim
To set up a MERN stack project structure for the Personal Expense Management application using React.js (Vite), Node.js, Express.js, and MongoDB (Mongoose), and verify server and database connectivity through a health-check endpoint.

## Algorithm
1. Initialize the frontend workspace with React (`react`, `react-dom`) and Vite (`vite`, `@vitejs/plugin-react`), and configure ESLint in `eslint.config.js`.
2. Configure the Vite development proxy in `vite.config.js` so `/api` requests forward to `http://localhost:5000`.
3. Initialize the backend workspace inside `server/` with `express`, `mongoose`, `cors`, and `dotenv`.
4. Create `server/config/db.js` to connect to MongoDB using `process.env.MONGODB_URI`.
5. Configure `server/server.js` with CORS, JSON parsing, and a `GET /api/health` route that pings MongoDB and returns connection status.
6. Create `src/App.jsx` to fetch `/api/health` and display the backend and database status.

## Software Required
- MongoDB (Local / MongoDB Atlas)
- Node.js (v24.14.1) & npm
- Express.js (`^4.21.2`)
- Mongoose (`^8.9.5`)
- React.js (`^19.3.1`) & Vite (`^8.4.0`)

## Program
All source files are placed inside [`Program/`](./Program/):
- Frontend configuration & entry:
  - [`Program/package.json`](./Program/package.json)
  - [`Program/vite.config.js`](./Program/vite.config.js)
  - [`Program/eslint.config.js`](./Program/eslint.config.js)
  - [`Program/index.html`](./Program/index.html)
  - [`Program/public/favicon.svg`](./Program/public/favicon.svg)
  - [`Program/src/main.jsx`](./Program/src/main.jsx)
  - [`Program/src/index.css`](./Program/src/index.css)
  - [`Program/src/App.jsx`](./Program/src/App.jsx)
- Backend setup & database connectivity:
  - [`Program/server/package.json`](./Program/server/package.json)
  - [`Program/server/.env.example`](./Program/server/.env.example)
  - [`Program/server/config/db.js`](./Program/server/config/db.js)
  - [`Program/server/server.js`](./Program/server/server.js)

### How to Run
```bash
cd Program
npm install
npm --prefix server install
# Copy Program/server/.env.example to Program/server/.env and set MONGODB_URI
npm run server
# In a second terminal:
npm run dev
```

## Output
- `GET /api/health` returned HTTP `200` with `{"status":"ok","server":"running","database":"connected","dbName":"expense_management"}` when MongoDB was connected (and HTTP `503` with `"database":"disconnected"` when `MONGODB_URI` was not configured).
- `npm run lint` and `npm run build` completed cleanly.

## Result
The MERN stack project structure, Express server, Vite API proxy, and MongoDB connectivity check were set up and verified successfully.

## Date of Submission
15/12/2026
