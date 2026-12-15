# EXPERIMENT 03

## Title
Building the Frontend with React (Expense Management UI & Dashboard)

## Aim
To build a responsive React frontend using reusable components, React Router navigation, navy-blue and green CSS styling, dynamic summary calculations, an Income vs. Expenses chart, and CRUD integration with the Express transaction API.

## Algorithm
1. Configure client-side routing in `src/App.jsx` for the landing page (`/`) and dashboard (`/dashboard`).
2. Build the landing page (`src/pages/Home.jsx`) using `Navbar`, `Features`, `HowItWorks`, `About`, and `Footer`.
3. Create API helper functions in `src/services/api.js` using `fetch` for `GET`, `POST`, `PUT`, and `DELETE` calls to `/api/transactions`.
4. Implement `src/pages/Dashboard.jsx` to fetch live transactions, calculate Total Income, Total Expenses, and Available Balance via `SummaryCard`, and render a 6-month Income vs. Expenses chart.
5. Build `TransactionList.jsx` and `TransactionModal.jsx` to add, edit, and delete transactions with loading, empty, success, and error feedback.

## Software Required
- React.js (`^19.3.1`) & React DOM (`^19.3.1`)
- React Router DOM (`^7.18.7`)
- Vite (`^8.4.0`)
- Node.js (v24.14.1) & npm
- Backend API server from EXP 2 running on port `5000`

## Program
All frontend files are placed inside [`Program/`](./Program/):
- Setup & Styles:
  - [`Program/package.json`](./Program/package.json)
  - [`Program/vite.config.js`](./Program/vite.config.js)
  - [`Program/eslint.config.js`](./Program/eslint.config.js)
  - [`Program/index.html`](./Program/index.html)
  - [`Program/src/main.jsx`](./Program/src/main.jsx)
  - [`Program/src/App.jsx`](./Program/src/App.jsx)
  - [`Program/src/App.css`](./Program/src/App.css)
  - [`Program/src/index.css`](./Program/src/index.css)
- API Service & Pages:
  - [`Program/src/services/api.js`](./Program/src/services/api.js)
  - [`Program/src/pages/Home.jsx`](./Program/src/pages/Home.jsx)
  - [`Program/src/pages/Dashboard.jsx`](./Program/src/pages/Dashboard.jsx)
- Components:
  - [`Program/src/components/Navbar.jsx`](./Program/src/components/Navbar.jsx)
  - [`Program/src/components/Features.jsx`](./Program/src/components/Features.jsx)
  - [`Program/src/components/HowItWorks.jsx`](./Program/src/components/HowItWorks.jsx)
  - [`Program/src/components/About.jsx`](./Program/src/components/About.jsx)
  - [`Program/src/components/Footer.jsx`](./Program/src/components/Footer.jsx)
  - [`Program/src/components/Sidebar.jsx`](./Program/src/components/Sidebar.jsx)
  - [`Program/src/components/SummaryCard.jsx`](./Program/src/components/SummaryCard.jsx)
  - [`Program/src/components/TransactionList.jsx`](./Program/src/components/TransactionList.jsx)
  - [`Program/src/components/TransactionModal.jsx`](./Program/src/components/TransactionModal.jsx)

### How to Run
```bash
# Start EXP 2 backend on port 5000 first, then:
cd Program
npm install
npm run dev
```

## Output
Verified end-to-end on `http://localhost:5173/dashboard`:
- Initial empty state displayed `₹0` totals and `"No transactions recorded yet."`.
- Adding `"Monthly Salary"` (`+₹35,000`) and `"Grocery Shopping"` (`-₹2,500`), editing to `"Supermarket Groceries"` (`-₹3,000`), reloading the page, and deleting both entries updated summary cards, chart bars, and MongoDB persistence with zero console or network errors.

## Result
The React frontend, reusable UI components, dynamic dashboard calculations, and transaction CRUD integration were built and verified successfully.

## Date of Submission
15/12/2026
