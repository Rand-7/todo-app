let editIndex = null;
let editModal = new bootstrap.Modal(
  document.getElementById("editModal")
);

// =====================
// DATA + LOCAL STORAGE
// =====================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// =====================
// SHOW TASKS (READ)
// =====================
function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    list.innerHTML += `
      <li class="list-group-item task ${task.status}">
        <span class="task-text">${task.text}</span>

        <div>
          <button class="btn btn-success btn-sm me-1"
            onclick="markCompleted(${index})">
            ✔
          </button>

          <button class="btn btn-secondary btn-sm me-1"
            onclick="markPending(${index})">
            ⏳
          </button>

          <button class="btn btn-warning btn-sm me-1"
            onclick="editTask(${index})">
            Edit
          </button>

          <button class="btn btn-danger btn-sm"
            onclick="deleteTask(${index})">
            Delete
          </button>
        </div>
      </li>
    `;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// =====================
// ADD TASK (CREATE)
// =====================
function addTask() {
  let input = document.getElementById("taskInput");
  let value = input.value.trim();

  if (value === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({
    text: value,
    status: "pending"
  });

  input.value = "";
  showTasks();
}

function markCompleted(index) {
  tasks[index].status = "completed";
  showTasks();
}

function markPending(index) {
  tasks[index].status = "pending";
  showTasks();
}


// =====================
// DELETE TASK (DELETE)
// =====================
function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}


// =====================
// EDIT TASK (UPDATE)
// =====================
function editTask(index) {
  editIndex = index;
  document.getElementById("editInput").value = tasks[index].text;
  editModal.show();
}

function saveEdit() {
  let newValue = document.getElementById("editInput").value.trim();

  if (newValue === "") {
    alert("Task cannot be empty");
    return;
  }

  tasks[editIndex].text = newValue;
  editModal.hide();
  showTasks();
}



// =====================
// LOAD TASKS
// =====================
showTasks();
