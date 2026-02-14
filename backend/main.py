from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS for frontend-backend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (resets on server restart)
tasks = []

# Task model
class Task(BaseModel):
    title: str
    completed: bool = False

# Get all tasks
@app.get("/tasks")
def get_tasks():
    return tasks

# Create new task
@app.post("/tasks")
def create_task(task: Task):
    tasks.append(task)
    return task

# Mark task as completed
@app.put("/tasks/{task_id}")
def update_task(task_id: int):
    if task_id < 0 or task_id >= len(tasks):
        raise HTTPException(status_code=404, detail="Task not found")

    tasks[task_id].completed = True
    return tasks[task_id]

# Delete task
@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    if task_id < 0 or task_id >= len(tasks):
        raise HTTPException(status_code=404, detail="Task not found")

    deleted_task = tasks.pop(task_id)
    return deleted_task
