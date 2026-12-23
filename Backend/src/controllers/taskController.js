const Task = require("../models/Task");


const createTask = async (req, res) =>{
try{
    const {title,description}= req.body;

    const task = await Task.create({
        title,
        description,
        userId : req.user.id
    });

    res.status(201).json({
        success:true,
        message: "Task create successfully",
        data: task
    })
} catch(error){
    res.status(500).json({
        success: false,
        message: error.message
});
}

};

const getTasks= async(req,res)=>{
    try{
        const tasks = await Task.find({
            userId: req.user.id
        });
        res.status(200).json({
            success: true,
            data: tasks,
            message: "Data Fetched Successfully"
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        });
    };

};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: id,
        userId: req.user.id
      },
      req.body,
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask
    });

  } catch (error) {
    console.error("Update task error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findOneAndDelete({
      _id: id,
      userId: req.user.id
    });

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: deletedTask
    });

  } catch (error) {
    console.error("Delete task error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
    deleteTask
};