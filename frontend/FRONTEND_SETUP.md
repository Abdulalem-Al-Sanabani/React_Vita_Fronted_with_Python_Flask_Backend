# Frontend Setup Guide

This document covers all steps required to set up and run the frontend app in this project.

## 1. Prerequisites

Install these tools first:

1. Node.js 18+ (LTS recommended)
2. npm (comes with Node.js)
3. A running backend API at http://localhost:5000

## 2. Open the Frontend Folder

From the project root, move into the frontend folder:

```bash
cd frontend
```

## 3. Install Dependencies

Install all required packages:

```bash
npm install
```

## 4. Start the Development Server

Run Vite in development mode:

```bash
npm run dev
```

After startup, open the local URL shown in the terminal (usually http://localhost:5173).

## 5. Backend Requirement (Important)

This frontend expects a backend server on http://localhost:5000 with these endpoints:

1. GET /tasks
2. POST /tasks
3. PATCH /tasks/:id
4. DELETE /tasks/:id

If the backend is not running or routes differ, task loading and actions will fail.

## 6. Build for Production

Create an optimized production build:

```bash
npm run build
```

Output files are generated in the dist folder.

## 7. Preview Production Build Locally

To preview the built app:

```bash
npm run preview
```

## 8. Lint the Project

Run lint checks:

```bash
npm run lint
```

## 9. Common Issues

1. Blank or old UI:
- Confirm src/main.jsx imports src/app2.jsx (current todo UI entry).
- Restart dev server after major file changes.

2. Tasks do not load:
- Verify backend is running on port 5000.
- Check browser dev tools network tab for failed requests.

3. CORS errors:
- Allow frontend origin (for example http://localhost:5173) in backend CORS settings.

4. Port conflict:
- If 5173 is busy, Vite will use another port. Use the URL printed in terminal.

## 10. Recommended Daily Workflow

1. Start backend server
2. Start frontend with npm run dev
3. Develop and verify task create/filter/complete/delete flows
4. Run npm run lint before commit
5. Build with npm run build before deployment
