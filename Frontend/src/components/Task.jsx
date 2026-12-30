
import { useState, useEffect, useCallback } from "react";
import TaskModal from "./TaskModal";
import axiosInstance from "../api/axiosInstance";

function Task() {
  // Modal and task states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  // Filter and search states
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("latest");
  const [search, setSearch] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalTasks: 0,
    hasNextPage: false,
    hasPreviousPage: false
  });
useEffect(() => {
  console.log("Task mounted");

  return () => {
    console.log("Task unmounted");
  };
}, []);
  // Fetch tasks from backend
 const fetchTasks = useCallback(async () => {
  try {
    setIsLoading(true);
    setErrorMessage("");

    const filters = {
      page: currentPage,
      limit: 5,
      sort: sortOrder
    };

    if (statusFilter !== "All") {
      filters.status = statusFilter;
    }

    if (search.trim()) {
      filters.search = search.trim();
    }

    const response = await axiosInstance.get("/tasks", {
      params: filters
    });

    setTasks(response.data.data);
    setPagination(response.data.pagination);

  } catch (error) {
    setErrorMessage(
      error.response?.data?.message || "Failed to fetch tasks"
    );
  } finally {
    setIsLoading(false);
  }
}, [currentPage, statusFilter, sortOrder, search]);

  // Fetch tasks whenever filters or page changes
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 300);

    return () => clearTimeout(timer);
  }, [fetchTasks]);

  // Add new task
  const addTask = async (newTask) => {
    try {
      setIsLoading(true);

      const response = await axiosInstance.post(
        "/tasks",
        newTask
      );

      if (response.data.success) {
        setIsModalOpen(false);

        // New task may appear on the first page
        setCurrentPage(1);
        await fetchTasks();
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
        // Remove deleted task from current UI
        const updatedTasks = tasks.filter(
          (task) => task._id !== id
        );

        setTasks(updatedTasks);

        // If current page becomes empty, go to previous page
        if (updatedTasks.length === 0 && currentPage > 1) {
          setCurrentPage((prev) => prev - 1);
        } else {
          await fetchTasks();
        }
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
        await fetchTasks();
      }

    } catch (error) {
      console.error(
        "Error updating task:",
        error.response?.data?.message || error.message
      );
    }
  };

  // Format task creation date and time
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const formattedDate = new Date(date);

    if (Number.isNaN(formattedDate.getTime())) {
      return "Date unavailable";
    }

    return formattedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };

  return (
    <>
      <section className="task-section" id="task-section">

        {/* Page heading */}
        <div className="task-section-header">
          <h1>My Tasks</h1>
          <p>Manage and track daily tasks</p>
        </div>

        <div className="task-container">

          {/* Task heading and Add button */}
          <div className="task-container-header">
            <h1>Task List</h1>

            <button
              className="task-btn"
              onClick={() => setIsModalOpen(true)}
            >
              + Add Task
            </button>
          </div>

          {/* Filter and search controls */}
          <div className="task-filter-bar">

            {/* Status filter */}
            <div className="status-toggle">
              {["All", "Pending", "Completed"].map((status) => (
                <button
                  key={status}
                  className={`filter-toggle ${
                    statusFilter === status ? "active" : ""
                  }`}
                  onClick={() => {
                    setStatusFilter(status);
                    setCurrentPage(1);
                  }}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="task-search">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            {/* Sort dropdown */}
            <select
              className="sort-option"
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="latest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>

          </div>

          {/* Task list */}
          <div className="task-card">

            {isLoading ? (
              <p className="task-message">
                Loading tasks...
              </p>
            ) : errorMessage ? (
              <p className="task-error">
                {errorMessage}
              </p>
            ) : tasks.length === 0 ? (
              <p className="task-message">
                No tasks found.
              </p>
            ) : (

              tasks.map((task) => (
                <div
                  className="card-container"
                  key={task._id}
                >

                  {/* Task details */}
                  <div className="task-text">

                    <h1>{task.title}</h1>

                    <p>{task.description}</p>

                    <span className="task-created-at">
                      {formatDate(task.createdAt)}
                    </span>

                  </div>

                  {/* Task actions */}
                  <div className="task-options">

                    <select
                      className={`status-option ${
                        task.status === "Completed"
                          ? "completed"
                          : "pending"
                      }`}
                      value={task.status}
                      onChange={(event) =>
                        handleStatusChange(
                          task._id,
                          event.target.value
                        )
                      }
                    >
                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Completed">
                        Completed
                      </option>

                    </select>

                    <button
                      className="task-delete"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              ))

            )}

          </div>

          {/* Pagination */}
          {!isLoading &&
            !errorMessage &&
            pagination.totalPages > 0 && (

            <div className="pagination">

              <button
                disabled={!pagination.hasPreviousPage}
                onClick={() => {
                  setCurrentPage((prev) => prev - 1);
                }}
              >
                Previous
              </button>

              <span>
                Page {pagination.currentPage} of{" "}
                {pagination.totalPages}
              </span>

              <button
                disabled={!pagination.hasNextPage}
                onClick={() => {
                  setCurrentPage((prev) => prev + 1);
                }}
              >
                Next
              </button>

            </div>

          )}

        </div>
      </section>

      {/* Add task modal */}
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
