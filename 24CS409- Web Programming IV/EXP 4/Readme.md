# EXPERIMENT 04

## Title
User Authentication with JWT (HTTP-Only Cookies & Protected Routes)

## Aim
To implement secure user registration and login with bcrypt password hashing, JWT authentication stored in HTTP-only cookies, session restoration on page refresh, logout, protected frontend/backend routes, and strict per-user transaction isolation.

## Algorithm
1. Define `User` schema in `server/models/User.js` with `bcryptjs` password hashing (`pre("save")`) and `matchPassword`.
2. Implement `registerUser`, `loginUser`, `logoutUser`, and `getCurrentUser` in `server/controllers/authController.js`, issuing a signed JWT in an `httpOnly`, `sameSite: "lax"` cookie on login and clearing it on logout.
3. Implement `protect` middleware in `server/middleware/authMiddleware.js` to verify `req.cookies.token` and attach `req.user`.
4. Scope `Transaction` records to `user` (`ObjectId` ref `User`) and enforce ownership checks (`403 Forbidden` on cross-user access) in `server/controllers/transactionController.js`.
5. On the frontend, create `AuthContext.jsx` (restoring session via `GET /api/auth/me` on mount/refresh) and `ProtectedRoute.jsx` (guarding `/dashboard`).
6. Integrate authentication into the existing `Register.jsx`, `Login.jsx`, `Navbar.jsx`, `Sidebar.jsx`, and `Dashboard.jsx` pages using `credentials: "include"` in `src/services/api.js`.

## Software Required
- MongoDB (Local / MongoDB Atlas)
- Node.js (v24.14.1) & npm
- Express.js (`^4.21.2`), Mongoose (`^8.9.5`), `bcryptjs` (`^3.0.2`), `jsonwebtoken` (`^9.0.2`), `cookie-parser` (`^1.4.7`)
- React.js (`^19.3.1`), React Router DOM (`^7.18.7`), Vite (`^8.4.0`)

## Program
All source files are placed inside [`Program/`](./Program/):
- Backend auth & user-scoped APIs:
  - [`Program/server/models/User.js`](./Program/server/models/User.js)
  - [`Program/server/models/Transaction.js`](./Program/server/models/Transaction.js)
  - [`Program/server/middleware/authMiddleware.js`](./Program/server/middleware/authMiddleware.js)
  - [`Program/server/controllers/authController.js`](./Program/server/controllers/authController.js)
  - [`Program/server/controllers/transactionController.js`](./Program/server/controllers/transactionController.js)
  - [`Program/server/routes/authRoutes.js`](./Program/server/routes/authRoutes.js)
  - [`Program/server/routes/transactionRoutes.js`](./Program/server/routes/transactionRoutes.js)
  - [`Program/server/server.js`](./Program/server/server.js)
- Frontend auth & protected UI:
  - [`Program/src/context/AuthContext.jsx`](./Program/src/context/AuthContext.jsx)
  - [`Program/src/components/ProtectedRoute.jsx`](./Program/src/components/ProtectedRoute.jsx)
  - [`Program/src/services/api.js`](./Program/src/services/api.js)
  - [`Program/src/pages/Register.jsx`](./Program/src/pages/Register.jsx)
  - [`Program/src/pages/Login.jsx`](./Program/src/pages/Login.jsx)
  - [`Program/src/pages/Dashboard.jsx`](./Program/src/pages/Dashboard.jsx)
  - [`Program/src/components/Sidebar.jsx`](./Program/src/components/Sidebar.jsx)
  - [`Program/src/components/Navbar.jsx`](./Program/src/components/Navbar.jsx)

### How to Run
```bash
cd Program
npm install
npm --prefix server install
# Copy Program/server/.env.example to Program/server/.env and set MONGODB_URI and JWT_SECRET
npm run server
# In a second terminal:
npm run dev
```

## Output
**Verified via backend API & database tests:**
- Unauthenticated `GET /api/auth/me` and `GET /api/transactions` → `401 Unauthorized`.
- `POST /api/auth/register` → `201 Created`; duplicate email → `409 Conflict`; stored MongoDB password confirmed as 60-character `$2...` bcrypt hash.
- `POST /api/auth/login` → `200 OK` with `Set-Cookie: token=...; HttpOnly; SameSite=Lax`; wrong password → `401 Unauthorized`.
- `GET /api/auth/me` with session cookie → `200 OK` returning authenticated user.
- Two-user isolation: User A's transaction (`201`) was hidden from User B (`GET /api/transactions` returned `count: 0`) and cross-user `GET`/`PUT`/`DELETE` returned `403 Forbidden`.
- `POST /api/auth/logout` → `200 OK`, after which `GET /api/auth/me` returned `401`.

**Pending manual/UI verification:**
- Automated end-to-end browser verification of the `Register.jsx` → `Login.jsx` → `Dashboard.jsx` → refresh → logout UI flow was stopped on browser takeover and remains to be verified interactively in the browser.

## Result
JWT authentication with bcrypt password hashing, HTTP-only cookies, protected APIs, and per-user data isolation were implemented and verified at the API/database level; final interactive browser walkthrough is pending.

## Date of Submission
15/12/2026
