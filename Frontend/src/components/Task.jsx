
import { useState, useEffect } from "react";
import TaskModal from "./TaskModal";
import axiosInstance from "../api/axiosInstance";

function Task() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const response = await axiosInstance.get("/tasks");

      if (response.data.success) {
        setTasks(response.data.data);
      }
    } catch (error) {
  console.error(
    "Error fetching tasks:",
    error.response?.data?.message || error.message
  );

  setErrorMessage(
    error.response?.data?.message || "Unable to fetch tasks"
  );
}
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add new task
  const addTask = async (newTask) => {
    try {
      setIsLoading(true);

      const response = await axiosInstance.post(
        "/tasks",
        newTask
      );

      if (response.data.success) {
        setTasks((prevTasks) => [
          ...prevTasks,
          response.data.data
        ]);

        setIsModalOpen(false);
      }

    } catch (error) {
      console.error(
        "Error creating task:",
        error.response?.data?.message || error.message
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const response = await axiosInstance.delete(
        `/tasks/${id}`
      );

      if (response.data.success) {
        setTasks((prevTasks) =>
          prevTasks.filter((task) => task._id !== id)
        );
      }

    } catch (error) {
      console.error(
        "Failed to delete task:",
        error.response?.data?.message || error.message
      );
    }
  };

  // Update task status
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await axiosInstance.patch(
        `/tasks/${taskId}`,
        {
          status: newStatus
        }
      );

      if (response.data.success) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === taskId
              ? response.data.data
              : task
          )
        );
      }

    } catch (error) {
      console.error(
        "Error updating task:",
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <>
      <section className="task-section" id="task-section">
        <div className="task-section-header">
          <h1>My Tasks</h1>
          <p>Manage and track daily task</p>
        </div>

        <div className="task-container">
          <div className="task-container-header">
            <h1>Task List</h1>

            <button
              className="task-btn"
              onClick={() => setIsModalOpen(true)}
            >
              Add Task
            </button>
          </div>

          <div className="task-card">
            {tasks.map((task) => (
              <div className="card-container" key={task._id}>
                <div>
                  <h1>{task.title}</h1>
                  <p>{task.description}</p>
                </div>

                <div className="task-options">
                  <select
                    className="status-option"
                    value={task.status}
                    onChange={(event) =>
                      handleStatusChange(
                        task._id,
                        event.target.value
                      )
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <div>
                    <button
                      className="task-delete"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isModalOpen && (
        <TaskModal
          onClose={() => setIsModalOpen(false)}
          onAddTask={addTask}
          isLoading={isLoading}
        />
      )}
    </>
  );
}

export default Task;
