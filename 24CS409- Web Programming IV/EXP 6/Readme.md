# EXPERIMENT 06

## Title
Connecting Frontend with Backend (Full-Stack Application)

## Aim / Description
To integrate the React.js (Vite) frontend with the Node.js and Express.js REST API backend and MongoDB database in the Personal Expense Management application to perform complete user-scoped CRUD operations (Create, Read, Update, Delete) with validation, error handling, loading states, and persistent storage.

## Technologies / Software Required
- **Frontend:** React.js (`^19.3.1`), React DOM (`^19.3.1`), React Router DOM (`^7.18.7`), Vite (`^8.4.0`)
- **Backend:** Node.js (v18+ / v24.x), Express.js (`^4.21.2`), Mongoose (`^8.9.5`), CORS, Cookie Parser, `bcryptjs`, `jsonwebtoken`, `dotenv`
- **Database:** MongoDB Community Server / MongoDB Atlas & MongoDB Compass

## Folder Structure
- [`Program/`](./Program/) – Complete standalone frontend and backend source code and configuration (`server/.env.example`, `package.json`, `server/package.json`, `vite.config.js`).
- [`Output/`](./Output/) – Actual application output and MongoDB/API verification screenshots.
- [`Connecting Frontend with Backend (Full-Stack Application).docx`](./Connecting%20Frontend%20with%20Backend%20(Full-Stack%20Application).docx) – Experiment record document.
- [`EXP6 (2).pdf`](./EXP6%20(2).pdf) – Final experiment record PDF.

## Installation & Execution Instructions
See [`Program/README.md`](./Program/README.md) for full details.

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

3. **Start the backend server (Terminal 1):**
   ```bash
   npm run server
   ```
   Verify backend and MongoDB connectivity at `http://localhost:5000/api/health`.

4. **Start the React frontend (Terminal 2):**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser. Vite proxies `/api` requests to `http://localhost:5000`.

## Output
Actual screenshots are stored inside [`Output/`](./Output/):
- `fig6_1_add_transaction_modal.png` – Add Transaction Form
- `fig6_2_saved_transaction_dashboard.png` – Saved Transaction in Dashboard
- `fig6_3_edited_transaction_dashboard.png` – Updated Transaction
- `fig6_4_deleted_transaction_dashboard.png` – Dashboard After Deleting Transaction
- `fig6_5_mongodb_api_verification.png` – REST API and MongoDB Verification

## Result
The React frontend was successfully connected to the Express.js backend and MongoDB. Transactions were created, displayed, updated, and deleted through the user interface, and the changes were verified in the database.

## Record PDF
See [`EXP6 (2).pdf`](./EXP6%20(2).pdf).
