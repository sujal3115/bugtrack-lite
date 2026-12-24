# BugTrack Lite

A lightweight, full-stack developer issue tracker built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) as part of the Frigga Cloud Software Developer Intern technical assessment.

## Features
- **Create Issues:** Log bugs, features, UI, or backend tasks with title, description, priority (`Low`, `Medium`, `High`), and category.
- **Live Status Tracking:** Update issue status (`Open`, `In Progress`, `Resolved`) directly from the list with real-time summary counters.
- **Search & Filter:** Debounced keyword search paired with status and priority filters powered by MongoDB queries.
- **Delete Issues:** Remove resolved or obsolete issues with instant UI sync.
- **Validation & Error Handling:** Mongoose schema validation on the backend with structured HTTP status codes (`400`, `404`, `500`) and user-friendly frontend error banners.

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, Axios, Lucide React
- **Backend:** Node.js, Express.js, Mongoose, CORS, Dotenv
- **Database:** MongoDB Atlas
- **AI Tool:** Code0 VS Code Extension

## Setup & Running Locally
1. **Backend:**
   - `cd backend && npm install`
   - Create `backend/.env` with `PORT=5001` and `MONGO_URI=your_mongodb_connection_string`
   - Run `npm run dev`
2. **Frontend:**
   - `cd frontend && npm install`
   - Run `npm run dev` and open `http://localhost:5173`

## AI Development Experience (Code0)
Used the **Code0 VS Code Extension** during development for:
1. **Architecture Understanding:** Mapped data flow between `backend/routes/issueRoutes.js` and `frontend/src/App.jsx`.
2. **Backend Error Handling Review:** Verified Mongoose `ValidationError` and `CastError` branches so invalid IDs return `400` instead of `500`.
3. **Query Optimization Check:** Reviewed regex search filters in `GET /api/issues` and identified indexing/pagination as a future scaling improvement.
4. **Debugging & Port Troubleshooting:** Verified Axios state handling and resolved the macOS AirPlay conflict on port `5000` by moving the API to port `5001`.
