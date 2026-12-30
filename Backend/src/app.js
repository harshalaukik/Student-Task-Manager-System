
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const logger = require("./middleware/loggerMiddleware");
const notFound = require("./middleware/notFoundMiddleware");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// General middleware
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Logging middleware
app.use(logger);

// Main route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Student Task Manager API"
  });
});

// API routes
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

// Handle unknown routes
app.use(notFound);

// Centralized error handler (must be last)
app.use(errorHandler);

module.exports = app;
