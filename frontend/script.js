let tasks = [];

async function loadTasks() {
    const response = await fetch("http://127.0.0.1:8000/tasks");
    tasks = await response.json();
    renderTasks();
}

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

function renderTasks() {
    const list = document.getElementById("taskList");
    const empty = document.getElementById("emptyState");

    list.innerHTML = "";

    // Show / hide empty state
    if (tasks.length === 0) {
        empty.style.display = "block";
        return;
    } else {
        empty.style.display = "none";
    }

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent = task.title + " - " + (task.completed ? "✅" : "❌");

        // COMPLETE BUTTON
        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Complete";

        if (task.completed) {
            completeBtn.disabled = true;
            completeBtn.style.opacity = "0.6";
        }

        completeBtn.addEventListener("click", async function() {
            await fetch(`http://127.0.0.1:8000/tasks/${index}`, {
                method: "PUT"
            });

            loadTasks();
        });

        // DELETE BUTTON
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", async function() {

            const confirmDelete = confirm("Are you sure you want to delete this task?");
            if (!confirmDelete) return;

            await fetch(`http://127.0.0.1:8000/tasks/${index}`, {
                method: "DELETE"
            });

            loadTasks();
        });

        li.appendChild(text);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

// ADD TASK
async function addTask() {
    const title = input.value.trim();
    if (title === "") return;

    await fetch("http://127.0.0.1:8000/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            completed: false
        })
    });

    input.value = "";
    loadTasks();
}

// Button click
addBtn.addEventListener("click", addTask);

// Enter key support
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Load tasks on page start
loadTasks();
