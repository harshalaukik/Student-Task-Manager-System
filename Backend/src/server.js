const express = require("express");

const app = express();

const PORT = 5000;

const tasks = [
    {
        id: 1,
        title: "Learn Node.js",
        description: "Understand Node.js fundamentals",
        completed: false
    },
    {
        id: 2,
        title: "Learn Express",
        description: "Understand Express routing",
        completed: false
    },
    {
        id: 3,
        title: "Build Task Manager",
        description: "Create task management APIs",
        completed: true
    }
];

app.get("/",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Welcome to student task manager API",
    });
});

app.get("/tasks", (req,res)=>{
res.status(200).json({
    success:true,
    message: "Task Fetched Successfully",
    data:tasks,
});
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});