# Student Task Manager

A full-stack task management application built using FastAPI (backend) and Vanilla JavaScript (frontend).

## Tech Stack

- Backend: FastAPI
- Frontend: HTML, CSS, JavaScript
- Communication: REST API (GET, POST, PUT, DELETE)

## Features

- Create new tasks
- Mark tasks as completed
- Delete tasks
- Backend as the source of truth
- Async frontend integration using fetch()
- Basic UX improvements (empty state, confirmation before delete, keyboard support)

## Architecture Overview

- Frontend sends HTTP requests to backend.
- Backend handles validation and updates in-memory task list.
- After every operation, frontend reloads tasks to maintain consistency.
- CORS middleware enables cross-origin communication.

## Limitations

- Uses in-memory storage (data resets on server restart)
- Uses index-based identification instead of unique IDs
- Not designed for horizontal scaling

## How to Run

### Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload

cd frontend
python -m http.server 5500
http://localhost:5500
