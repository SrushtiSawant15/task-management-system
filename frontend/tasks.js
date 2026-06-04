const API = "http://localhost:8080";

if (!localStorage.getItem("token")) {
  window.location.href = "login.html";
}

let editMode = false;
let editingTaskId = null;

function getToken() {
  return localStorage.getItem("token");
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

async function createTask() {
  const title = document.getElementById("title").value.trim();

  const description = document.getElementById("description").value.trim();

  const status = document.getElementById("status").value;

  const priority = document.getElementById("priority").value;

  const dueDate = document.getElementById("dueDate").value;

  if (!title || !description) {
    alert("Title and Description are required");

    return;
  }

  const payload = {
    title,
    description,
    status,
    priority,
    dueDate,
  };

  try {
    let response;

    if (editMode) {
      response = await fetch(`${API}/tasks/${editingTaskId}`, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + getToken(),
        },

        body: JSON.stringify(payload),
      });
    } else {
      response = await fetch(`${API}/tasks`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + getToken(),
        },

        body: JSON.stringify(payload),
      });
    }

    if (!response.ok) {
      const text = await response.text();

      console.log(text);

      alert("Operation Failed");

      return;
    }

    resetForm();

    loadTasks();
  } catch (error) {
    console.error(error);

    alert("Server Error");
  }
}

function editTask(id, title, description, status, priority, dueDate) {
  editMode = true;

  editingTaskId = id;

  document.getElementById("title").value = title;

  document.getElementById("description").value = description;

  document.getElementById("status").value = status;

  document.getElementById("priority").value = priority;

  document.getElementById("dueDate").value = dueDate;

  document.getElementById("submitBtn").innerText = "Update Task";
}

function resetForm() {
  editMode = false;

  editingTaskId = null;

  document.getElementById("title").value = "";

  document.getElementById("description").value = "";

  document.getElementById("status").value = "TODO";

  document.getElementById("priority").value = "LOW";

  document.getElementById("dueDate").value = "";

  document.getElementById("submitBtn").innerText = "Add Task";
}

async function loadTasks() {
  try {
    const response = await fetch(`${API}/tasks`, {
      headers: {
        Authorization: "Bearer " + getToken(),
      },
    });

    if (!response.ok) {
      throw new Error("Failed to load tasks");
    }

    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
      taskList.innerHTML = `<h3>No Tasks Found</h3>`;

      return;
    }

    tasks.forEach((task) => {
      taskList.innerHTML += `

            <div class="task-card">

                <h3>${task.title}</h3>

                <p>
                    <strong>Description:</strong>
                    ${task.description}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${task.status}
                </p>

                <p>
                    <strong>Priority:</strong>
                    ${task.priority}
                </p>

                <p>
                    <strong>Due Date:</strong>
                    ${task.dueDate || "-"}
                </p>

                <div class="btn-group">

                    <button
                        class="edit-btn"
                        onclick="editTask(
                            ${task.id},
                            '${task.title.replace(/'/g, "\\'")}',
                            '${task.description.replace(/'/g, "\\'")}',
                            '${task.status}',
                            '${task.priority}',
                            '${task.dueDate || ""}'
                        )">

                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteTask(${task.id})">

                        Delete
                    </button>

                </div>

            </div>
            `;
    });
  } catch (error) {
    console.error(error);
  }
}

async function deleteTask(id) {
  if (!confirm("Delete this task?")) {
    return;
  }

  try {
    const response = await fetch(`${API}/tasks/${id}`, {
      method: "DELETE",

      headers: {
        Authorization: "Bearer " + getToken(),
      },
    });

    if (response.ok) {
      loadTasks();
    } else {
      alert("Delete Failed");
    }
  } catch (error) {
    console.error(error);
  }
}

window.onload = () => {
  loadTasks();
};
