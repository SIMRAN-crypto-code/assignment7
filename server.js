// server.js

const express = require("express");

const app = express();

app.use(express.json());

// Sample To-Do Data
let todos = [
    {
        id: 1,
        title: "Complete Assignment 7",
        description: "Prepare API documentation",
        status: "pending"
    }
];

// Auto Increment ID
let nextId = 2;

/*
=====================================
1. GET ALL TASKS
=====================================
*/

app.get("/todos", (req, res) => {

    res.status(200).json(todos);

});

/*
=====================================
2. GET SINGLE TASK
=====================================
*/

app.get("/todos/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = todos.find(todo => todo.id === id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    res.status(200).json(task);

});

/*
=====================================
3. CREATE NEW TASK
=====================================
*/

app.post("/todos", (req, res) => {

    const { title, description, status } = req.body;

    // Validation
    if (!title) {
        return res.status(400).json({
            error: "Title is required"
        });
    }

    const newTask = {
        id: nextId++,
        title: title,
        description: description || "",
        status: status || "pending"
    };

    todos.push(newTask);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });

});

/*
=====================================
4. UPDATE TASK
=====================================
*/

app.put("/todos/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = todos.find(todo => todo.id === id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    const { title, description, status } = req.body;

    // Validation
    if (!title) {
        return res.status(400).json({
            error: "Title is required"
        });
    }

    task.title = title;
    task.description = description || task.description;
    task.status = status || task.status;

    res.status(200).json({
        message: "Task updated successfully",
        task: task
    });

});

/*
=====================================
5. DELETE TASK
=====================================
*/

app.delete("/todos/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const taskIndex = todos.findIndex(todo => todo.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    todos.splice(taskIndex, 1);

    res.status(200).json({
        message: "Task deleted successfully"
    });

});

/*
=====================================
INVALID ROUTE HANDLER
=====================================
*/

app.use((req, res) => {

    res.status(404).json({
        error: "Route not found"
    });

});

/*
=====================================
START SERVER
=====================================
*/

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});