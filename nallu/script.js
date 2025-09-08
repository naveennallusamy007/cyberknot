let tasks = [];

// Add Task
function addTask() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const deadline = document.getElementById("deadline").value;
  const status = document.getElementById("status").value;

  if (!title || !deadline) {
    alert("Please enter Title and Deadline!");
    return;
  }

  const task = {
    id: Date.now(),
    title,
    description,
    deadline,
    status,
    added: new Date().toLocaleDateString()
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  clearForm();
}

// Clear form fields
function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("deadline").value = "";
  document.getElementById("status").value = "Pending";
}

// Clear all tasks
function clearAll() {
  if (confirm("Are you sure you want to clear all tasks?")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// Edit Task
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  document.getElementById("title").value = task.title;
  document.getElementById("description").value = task.description;
  document.getElementById("deadline").value = task.deadline;
  document.getElementById("status").value = task.status;

  deleteTask(id);
}

// Save to Local Storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from Local Storage
function loadTasks() {
  const stored = localStorage.getItem("tasks");
  if (stored) {
    tasks = JSON.parse(stored);
  }
  renderTasks();
}

// Render tasks
function renderTasks() {
  const container = document.getElementById("taskContainer");
  container.innerHTML = "";

  let filter = document.getElementById("filter").value;
  let sort = document.getElementById("sort").value;

  let filteredTasks = tasks.filter(task => filter === "All" || task.status === filter);

  if (sort === "Deadline") {
    filteredTasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  } else if (sort === "Title") {
    filteredTasks.sort((a, b) => a.title.localeCompare(b.title));
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
      <div class="task-header">
        <strong>${task.title}</strong>
        <span>${task.status}</span>
      </div>
      <p>${task.description}</p>
      <small>Deadline: ${task.deadline} | Added: ${task.added}</small>
      <div class="task-buttons">
        <button onclick="editTask(${task.id})">Edit</button>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;
    container.appendChild(li);
  });

  updateProgress();
}

// Update progress bar
function updateProgress() {
  let completed = tasks.filter(t => t.status === "Completed").length;
  let total = tasks.length;
  let percent = total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").textContent = '${completed}/${total} tasks completed';
}

// Load when page starts
window.onload = loadTasks;