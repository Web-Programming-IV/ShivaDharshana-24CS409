# EXPERIMENT 05

## Title
Form Validation and Error Handling in MERN Stack

## Aim
To implement client-side and server-side form validation, clear user-facing form error messages, and centralized Express API error handling across authentication and transaction workflows.

## Algorithm
1. Validate registration and login inputs (`name`, `email`, `password`, `confirmPassword`) on the frontend in `Register.jsx` and `Login.jsx`, displaying inline error banners via `.login-error`.
2. Validate transaction modal inputs (`title`, `type`, `amount >= 0.01`, `category`, `date`) in `TransactionModal.jsx` and disable submit buttons during async requests.
3. Handle API error statuses and network failures in `src/services/api.js` (`handleResponse`) and surface error/retry/success banners in `Dashboard.jsx`.
4. Enforce backend input validation in `authController.js` and `transactionController.js` (`validateTransactionInput`, `mongoose.Types.ObjectId.isValid`) alongside Mongoose schema rules in `User.js` and `Transaction.js`.
5. Catch unmatched routes (`404`), malformed JSON payloads (`SyntaxError` → `400`), Mongoose `ValidationError` (`400`), `CastError` (`400`), and duplicate keys (`11000` → `409`) in `server/server.js`.

## Software Required
- React.js (`^19.3.1`) & Vite (`^8.4.0`)
- Node.js (v24.14.1), Express.js (`^4.21.2`), Mongoose (`^8.9.5`)
- MongoDB (Local / MongoDB Atlas)

## Program
All source files are placed inside [`Program/`](./Program/):
- Frontend validation & error UI:
  - [`Program/src/pages/Register.jsx`](./Program/src/pages/Register.jsx)
  - [`Program/src/pages/Login.jsx`](./Program/src/pages/Login.jsx)
  - [`Program/src/components/TransactionModal.jsx`](./Program/src/components/TransactionModal.jsx)
  - [`Program/src/pages/Dashboard.jsx`](./Program/src/pages/Dashboard.jsx)
  - [`Program/src/services/api.js`](./Program/src/services/api.js)
- Backend validation & error middleware:
  - [`Program/server/controllers/authController.js`](./Program/server/controllers/authController.js)
  - [`Program/server/controllers/transactionController.js`](./Program/server/controllers/transactionController.js)
  - [`Program/server/models/User.js`](./Program/server/models/User.js)
  - [`Program/server/models/Transaction.js`](./Program/server/models/Transaction.js)
  - [`Program/server/server.js`](./Program/server/server.js)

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
**Verified via backend API tests & build checks:**
- `POST /api/transactions` with missing fields, `amount <= 0`, invalid `type`, or malformed JSON → `400 Bad Request` with descriptive JSON `message` and `errors`.
- `GET`/`PUT`/`DELETE /api/transactions/:id` with malformed ObjectId → `400`; non-existent valid ObjectId → `404`.
- `PUT /api/transactions/:id` with empty body or negative amount → `400`.
- `POST /api/auth/register` with duplicate email → `409`; `POST /api/auth/login` with wrong credentials → `401`.
- Frontend `npm run lint` and `npm run build` passed cleanly.

**Pending manual/UI verification:**
- Interactive browser checks for registration password-mismatch error and login error UI messages remain to be verified directly in the browser.

## Result
Client-side form validation, server-side request/schema validation, and centralized Express error handling were implemented and verified at the API and build levels; interactive UI validation checks remain to be confirmed in the browser.

## Date of Submission
15/12/2026
