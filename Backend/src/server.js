const express = require("express");
const taskRouter = require("./routes/taskRoutes");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;



app.get("/",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Welcome to student task manager API",
    });
});

app.use("/tasks", taskRouter);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});