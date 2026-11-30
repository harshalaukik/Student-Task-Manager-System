const express = require("express");

const app = express();

const PORT = 5000;

app.get("/api",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Welcome to student task manager API",
    });
});

app.get("/api/info",(req,res)=>{
res.status(200).json({
 "success": true,
  "project": "Student Task Manager",
  "developer": "Your Name",
  "version": "1.0.0"
});
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});