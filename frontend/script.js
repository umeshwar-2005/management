const API = "http://localhost:5000";

let token = "";

async function register() {

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  alert(result.message);
}

async function login() {

  const data = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  token = result.token;

  alert("Login Successful");

  loadTasks();
}

async function addTask() {

  const data = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value
  };

  await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify(data)
  });

  loadTasks();
}

async function loadTasks() {

  const res = await fetch(`${API}/tasks`, {
    headers: {
      Authorization: token
    }
  });

  const tasks = await res.json();

  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach((task) => {

    taskList.innerHTML += `
      <div class="task">
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p>${task.status}</p>

        <button onclick="deleteTask(${task.id})">
          Delete
        </button>
      </div>
    `;
  });
}

async function deleteTask(id) {

  await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: token
    }
  });

  loadTasks();
}