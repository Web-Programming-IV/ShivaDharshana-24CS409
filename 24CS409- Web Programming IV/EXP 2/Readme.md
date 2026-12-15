# EXPERIMENT 02

## Title
Building REST APIs with Express.js and MongoDB

## Aim
To design and implement RESTful CRUD APIs (`GET`, `POST`, `PUT`, `DELETE`) for personal expense transactions using Express.js and MongoDB (Mongoose), with request validation, ObjectId verification, and proper HTTP status codes.

## Algorithm
1. Configure Express and Mongoose connection in `server/config/db.js` and `server/server.js`.
2. Define the `Transaction` Mongoose schema (`title`, `amount`, `type`, `category`, `date`, `note`) in `server/models/Transaction.js`.
3. Implement controller functions (`getTransactions`, `getTransactionById`, `createTransaction`, `updateTransaction`, `deleteTransaction`) in `server/controllers/transactionController.js`.
4. Validate required fields, `amount >= 0.01`, `type` (`income` or `expense`), date values, and MongoDB ObjectIds, returning `400`, `404`, `201`, and `200` status codes appropriately.
5. Mount routes in `server/routes/transactionRoutes.js` under `/api/transactions` and verify database status via `GET /api/health`.

## Software Required
- MongoDB (Local / MongoDB Atlas)
- Node.js (v24.14.1) & npm
- Express.js (`^4.21.2`)
- Mongoose (`^8.9.5`)

## Program
All backend files are placed inside [`Program/server/`](./Program/server/):
- [`Program/server/package.json`](./Program/server/package.json)
- [`Program/server/.env.example`](./Program/server/.env.example)
- [`Program/server/config/db.js`](./Program/server/config/db.js)
- [`Program/server/models/Transaction.js`](./Program/server/models/Transaction.js)
- [`Program/server/controllers/transactionController.js`](./Program/server/controllers/transactionController.js)
- [`Program/server/routes/transactionRoutes.js`](./Program/server/routes/transactionRoutes.js)
- [`Program/server/server.js`](./Program/server/server.js)

### How to Run
```bash
cd Program/server
npm install
# Copy .env.example to .env and configure MONGODB_URI
npm run dev
```

## Output
Verified against MongoDB (`expense_management`):
- `GET /api/health` → `200 OK` (`database: "connected"`)
- `POST /api/transactions` (valid payload) → `201 Created`; (invalid amount/type/missing fields/malformed JSON) → `400 Bad Request`
- `GET /api/transactions` and `GET /api/transactions/:id` → `200 OK` (`400` on invalid ID, `404` when missing)
- `PUT /api/transactions/:id` → `200 OK` (`400` on invalid update, `404` when missing)
- `DELETE /api/transactions/:id` → `200 OK` (`400` on invalid ID, `404` when missing)

## Result
The Express.js and Mongoose REST APIs for Transaction CRUD operations were successfully implemented and tested.

## Date of Submission
15/12/2026
