# StudyFlow API — Project 2 (Backend Logic & API Layer)

A RESTful API built with **Node.js** and **Express.js** acting as the backend logic engine ("the nervous system") for the StudyFlow web application. It handles task management, payload validation, complete CRUD operations, and communicates asynchronously with the frontend via the Fetch API.

---

## Features

- **RESTful Resource Architecture:** Follows standard REST conventions with noun-based routing (`/api/tasks`).
- **Full CRUD Operations:** Implements `GET`, `POST`, `PUT`, and `DELETE` endpoints.
- **Input Validation (Gatekeeper Rule):** Enforces syntactic and semantic checks on incoming request bodies to prevent malformed data.
- **Semantic HTTP Status Codes:** Returns precise codes (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`).
- **CORS Enabled:** Permits cross-origin requests between the client-side UI and the Express backend.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Middleware:** `cors`, `express.json()`
- **API Testing:** Postman

---

## API Endpoints

| Method | Endpoint | Description | Success Code | Error Code |
|---|---|---|---|---|
| `GET` | `/api/tasks` | Retrieve all tasks | `200 OK` | `500 Internal Server Error` |
| `POST` | `/api/tasks` | Create a new task (with validation) | `201 Created` | `400 Bad Request` |
| `PUT` | `/api/tasks/:id` | Update or toggle task completion | `200 OK` | `404 Not Found` |
| `DELETE` | `/api/tasks/:id` | Remove a task by ID | `200 OK` | `404 Not Found` |

---

## Request & Response Examples

### 1. Fetch All Tasks
- **Route:** `GET /api/tasks`
- **Response (`200 OK`):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Review Responsive Grid Concepts",
      "subject": "Web Development",
      "priority": "High",
      "date": "2026-08-28",
      "completed": false
    }
  ]
}
```

### 2. Create Task
- **Route:** `POST /api/tasks`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "title": "Complete Database Normalization Exercises",
  "subject": "Database Systems",
  "priority": "High",
  "date": "2026-09-02"
}
```
- **Response (`201 Created`):**
```json
{
  "success": true,
  "data": {
    "id": 1756555200000,
    "title": "Complete Database Normalization Exercises",
    "subject": "Database Systems",
    "priority": "High",
    "date": "2026-09-02",
    "completed": false
  }
}
```

### 3. Update Task Status
- **Route:** `PUT /api/tasks/1`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "completed": true
}
```
- **Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Review Responsive Grid Concepts",
    "subject": "Web Development",
    "priority": "High",
    "date": "2026-08-28",
    "completed": true
  }
}
```

### 4. Delete Task
- **Route:** `DELETE /api/tasks/1`
- **Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## Installation & Setup

1. Open your terminal and navigate to the project directory:
   ```bash
   cd "project 2"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   node main.js
   ```

4. The server will be active at `http://localhost:3000`.

---

## Internship Track Progression

- [x] **Project 2:** Backend API & Server Logic (Express.js, REST Architecture, Input Validation)