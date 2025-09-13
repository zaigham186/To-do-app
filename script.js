const taskInput = document.getElementById("task-input");
const dueDate = document.getElementById("due-date");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const search = document.getElementById("search");
const filter = document.getElementById("filter");
const themeToggle = document.getElementById("theme-toggle");
const exportBtn = document.getElementById("export");
const importInput = document.getElementById("import");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  const searchText = search.value.toLowerCase();
  const filterValue = filter.value;

  tasks.forEach((task, index) => {
    let matchSearch = task.text.toLowerCase().includes(searchText);
    let matchFilter =
      filterValue === "all" ||
      (filterValue === "completed" && task.completed) ||
      (filterValue === "pending" && !task.completed) ||
      (filterValue === "high" && task.priority === "high");

    if (matchSearch && matchFilter) {
      const li = document.createElement("li");
      li.className = `priority-${task.priority} ${task.completed ? "completed" : ""}`;
      li.innerHTML = `
        <span>${task.text} <small>[${task.priority}] - Due: ${task.due || "No date"}</small></span>
        <div class="task-actions">
          <button onclick="toggleComplete(${index})">✔</button>
          <button onclick="editTask(${index})">✏</button>
          <button onclick="deleteTask(${index})">🗑</button>
        </div>
      `;
      taskList.appendChild(li);
    }
  });
}

function addTask() {
  if (taskInput.value.trim() === "") return;
  tasks.push({
    text: taskInput.value,
    due: dueDate.value,
    priority: priority.value,
    completed: false,
  });
  taskInput.value = "";
  dueDate.value = "";
  priority.value = "medium";
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit Task:", tasks[index].text);
  if (newText !== null) {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Export tasks
exportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(tasks)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "tasks.json";
  a.click();
});

// Import tasks
importInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    tasks = JSON.parse(event.target.result);
    saveTasks();
    renderTasks();
  };
  reader.readAsText(file);
});

// Dark mode toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "🌙";
});

addTaskBtn.addEventListener("click", addTask);
search.addEventListener("input", renderTasks);
filter.addEventListener("change", renderTasks);

// Initial render
renderTasks();
