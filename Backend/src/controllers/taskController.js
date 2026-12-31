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

const getTaskStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const total = await Task.countDocuments({ userId });

    const completed = await Task.countDocuments({
      userId,
      status: "Completed"
    });

    const pending = await Task.countDocuments({
      userId,
      status: "Pending"
    });

    res.status(200).json({
      success: true,
      data: {
        total,
        completed,
        pending
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch task statistics"
    });
  }
};

const getTasks = async (req, res) => {
  try {
    // 1. Read query parameters
    const {
      status,
      sort,
      search,
      page = 1,
      limit = 5
    } = req.query;

    // 2. Convert query values into numbers
    const currentPage = Number(page);
    const perPage = Number(limit);

    // 3. Validate pagination values
    if (
      !Number.isInteger(currentPage) ||
      !Number.isInteger(perPage) ||
      currentPage < 1 ||
      perPage < 1 ||
      perPage > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Page must be positive and limit must be between 1 and 100"
      });
    }

    // 4. Always get only logged-in user's tasks
    const filter = {
      userId: req.user.id
    };

    // 5. Filter by status
    if (status) {
      if (!["Pending", "Completed"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status. Use Pending or Completed."
        });
      }

      filter.status = status;
    }

    // 6. Search by title
    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.title = {
        $regex: escapedSearch,
        $options: "i"
      };
    }

    // 7. Sort by creation date
    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort && sort !== "latest") {
      return res.status(400).json({
        success: false,
        message: "Invalid sort value. Use latest or oldest."
      });
    }

    // 8. Calculate how many documents to skip
    const skip = (currentPage - 1) * perPage;

    // 9. Get total matching tasks
    const totalTasks = await Task.countDocuments(filter);

    // 10. Get only tasks for the requested page
    const tasks = await Task.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(perPage);

    // 11. Calculate total pages
    const totalPages = Math.ceil(totalTasks / perPage);

    // 12. Send response
    return res.status(200).json({
      success: true,
      count: tasks.length,
      pagination: {
        currentPage,
        limit: perPage,
        totalTasks,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1
      },
      data: tasks
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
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
  getTaskStats,
  getTasks,
  updateTask,
  deleteTask
};