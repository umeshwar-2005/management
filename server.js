const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];

// Home Route
app.get("/", (req, res) => {
  res.send("Task Manager Server Running");
});

// Get All Tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add Task
app.post("/tasks", (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    status: "Pending"
  };

  tasks.push(newTask);

  res.json({
    message: "Task Added",
    task: newTask
  });
});

// Update Task
app.put("/tasks/:id", (req, res) => {

  const taskId = Number(req.params.id);

  tasks = tasks.map((task) => {

    if (task.id === taskId) {
      return {
        ...task,
        ...req.body
      };
    }

    return task;
  });

  res.json({
    message: "Task Updated"
  });
});

// Delete Task
app.delete("/tasks/:id", (req, res) => {

  const taskId = Number(req.params.id);

  tasks = tasks.filter(
    (task) => task.id !== taskId
  );

  res.json({
    message: "Task Deleted"
  });
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});