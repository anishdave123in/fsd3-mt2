## Frontend render url--> https://fsd3-mt2-frontend-9p0i.onrender.com/
## Backend render url--> https://fsd3-mt2-7p1t.onrender.com/

# Campus Facility Complaint Management System (fsd3-mt2)

Full stack web app where students submit complaints about campus facilities and staff view, filter, update and delete them.

**Stack:** React (Vite) · Node.js · Express.js · MongoDB · Mongoose

> Roll number and name are shown in the footer of every page. Set them in `frontend/.env` (`VITE_ROLL_NO`, `VITE_STUDENT_NAME`).

## Features
- Submit complaint (validated form; new complaints are always `Pending`)
- Dashboard with total / pending / in-progress / resolved counts
- All complaints table with search by roll number, filter by category and status
- Complaint details page with status update (In Progress / Resolved) and delete

## Folder structure
```
fsd3-mt2/
├── frontend/   React app (components, pages, services)
├── backend/    Express API (config, models, controllers, routes)
└── README.md
```

## REST API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/complaints | Submit a new complaint |
| GET | /api/complaints | Get all complaints (`?rollNumber=&category=&status=`) |
| GET | /api/complaints/:id | Get complaint details |
| PUT | /api/complaints/:id | Update complaint details/status |
| DELETE | /api/complaints/:id | Delete a complaint |
| GET | /api/dashboard | `{ total, pending, inProgress, resolved }` |

Status codes: 200 OK, 201 Created, 400 validation/invalid id, 404 not found, 500 server error.

## Database
Database `CampusComplaintDB`, collection `complaints`. Fields: studentName, rollNumber, email, category, location, description, status (`Pending` | `In Progress` | `Resolved`, default `Pending`), plus `createdAt`/`updatedAt` (timestamps).

## Run locally
Requirements: Node.js 18+ and a MongoDB instance (local or Atlas).

**Backend**
```bash
cd backend
cp .env.example .env      # set MONGO_URI
npm install
npm run dev               # http://localhost:5000
```

**Frontend**
```bash
cd frontend
cp .env.example .env      # set VITE_API_URL, VITE_ROLL_NO, VITE_STUDENT_NAME
npm install
npm run dev               # http://localhost:5173
```

## Deploy on Render
**Backend (Web Service)**
- Root directory: `backend` · Build: `npm install` · Start: `npm start`
- Environment variables: `MONGO_URI` (MongoDB Atlas URI), `CLIENT_URL` (your frontend URL, no trailing slash)

**Frontend (Static Site)**
- Root directory: `frontend` · Build: `npm install && npm run build` · Publish directory: `dist`
- Environment variables: `VITE_API_URL` (`https://<your-backend>.onrender.com/api`), `VITE_ROLL_NO`, `VITE_STUDENT_NAME`
- Redirect/Rewrite rule: `/*` → `/index.html` (Rewrite) so page refreshes on routes like `/complaints` work.

## Submit to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/fsd3-mt2.git
git push -u origin main
```
`node_modules` and `.env` files are ignored by `.gitignore`.
