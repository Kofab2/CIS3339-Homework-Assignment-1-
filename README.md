# CIS 3339 Homework 1 – Student Management (Vue 3 + Express + MongoDB)

## Required software
- Node.js 18+ and npm
- MongoDB Community Edition running locally (no Atlas, no credentials)
- A modern web browser

## Environment variables (committed `.env`)
| Name | Value |
|------|-------|
| `PORT` | `3000` |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/cis3339_homework1` |

## Start MongoDB Community Edition
- macOS (Homebrew): `brew services start mongodb-community`
- Windows: start the "MongoDB Server" service (or run `mongod`)
- Linux: `sudo systemctl start mongod`

The database, collections, and indexes are created automatically on first start. No seed or setup step is needed.

## Install, build, run
```bash
npm install      # installs root, backend, and frontend dependencies
npm run build    # builds the Vue app into frontend/dist
npm start        # starts Express, which serves the API and the built app
```
Open **http://localhost:3000**.

## Development (optional)
Run `npm start` in one terminal and `npm run dev:frontend` in another, then open http://localhost:5173 (Vite proxies `/api` to port 3000).

## API
`GET/POST /api/students`, `DELETE /api/students/:studentId`, `GET/POST /api/courses`, `DELETE /api/courses/:courseId`, `POST /api/enrollments`, `GET /api/enrollments?courseId=`.
Duplicates return 409, validation errors 400, missing records 404. Deleting a student or course also deletes its enrollments.
# CIS3339-Homework-Assignment-1-
