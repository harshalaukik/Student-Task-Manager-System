const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {createTask,getTaskStats,getTasks,updateTask,deleteTask}= require("../controllers/taskController");

router.use(authMiddleware);
router.post("/",createTask);
router.get("/stats", getTaskStats);
router.get("/",getTasks);
router.patch("/:id",updateTask);
router.delete("/:id",deleteTask);

module.exports= router;