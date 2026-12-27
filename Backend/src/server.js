const express = require("express");
const taskRouter = require("./routes/taskRoutes");

const dotenv = require("dotenv");
const connectDB = require("./config/db");
const dns = require("dns");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

dns.setServers([

    "1.1.1.1",
    "8.8.8.8"
]);

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;



app.use(cors({
    origin: "http://localhost:5173"
}));

app.get("/",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Welcome to student task manager API",
    });
});

app.use("/tasks", taskRouter);
app.use("/auth", authRoutes);


const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
};

startServer();