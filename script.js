// Load tasks from local storage
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  renderTimeline();
  updateProgress();
});

// Add Task
function addTask() {
  const title = document.getElementById("taskTitle").value;
  const date = document.getElementById("taskDate").value;

  if (title === "" || date === "") {
    alert("Please enter a task and select a date.");
    return;
  }

  const task = {
    id: Date.now(),
    title: title,
    date: date,
    completed: false
  };

  saveTask(task);
  appendTask(task);
  renderTimeline();
  updateProgress();

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDate").value = "";
}

// Save task to local storage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  document.getElementById("taskList").innerHTML = "";
  tasks.forEach(task => appendTask(task));
}

// Append task to UI
function appendTask(task) {
  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");
  li.setAttribute("data-id", task.id);

  if (task.completed) {
    li.classList.add("completed");
  }

  li.innerHTML = `
    <span onclick="toggleComplete(${task.id})">
      ${task.title} - <small>${task.date}</small>
    </span>
    <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
  `;

  taskList.appendChild(li);
}

// Toggle task complete
function toggleComplete(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => {
    if (task.id === id) task.completed = !task.completed;
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
  renderTimeline();
  updateProgress();
}

// Delete task
function deleteTask(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
  renderTimeline();
  updateProgress();
}

// Render timeline
function renderTimeline() {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.length === 0) return;

  const dates = tasks.map(t => new Date(t.date));
  const minDate = Math.min(...dates);
  const maxDate = Math.max(...dates);
  const totalRange = maxDate - minDate || 1;

  tasks.forEach(task => {
    const taskDate = new Date(task.date);
    const offset = ((taskDate - minDate) / totalRange) * 100;

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("timeline-task");
    if (task.completed) taskDiv.classList.add("completed");

    taskDiv.style.left = offset + "%";
    taskDiv.style.width = "90px";

    taskDiv.textContent = task.title;
    timeline.appendChild(taskDiv);
  });
}

// Update progress text
function updateProgress() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.length === 0) {
    document.getElementById("progressText").innerText = "Progress: 0%";
    return;
  }

  const completed = tasks.filter(t => t.completed).length;
  const percent = Math.round((completed / tasks.length) * 100);

  document.getElementById("progressText").innerText =
    `Progress: ${completed}/${tasks.length} tasks (${percent}%)`;
    document.getElementById("progressFill").style.width = percent + "%";
}
