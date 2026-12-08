import { useState, useEffect } from "react";
import TaskModal from "./TaskModal";

function Task() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:5000/tasks");
      const result = await response.json();

      if (result.success) {
        setTasks(result.data);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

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
                      handleStatusChange(task._id, event.target.value)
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
         
        />
      )}
    </>
  );
}

export default Task;