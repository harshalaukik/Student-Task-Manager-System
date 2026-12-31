
import { useState, useEffect, useCallback } from "react";

import TaskModal from "../components/TaskModal";
import TaskCard from "../components/TaskCard";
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
        error.response?.data?.message ||
        "Failed to fetch tasks"
      );

    } finally {
      setIsLoading(false);
    }

  }, [currentPage, statusFilter, sortOrder, search]);

  // Fetch tasks when filters or page change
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
      setErrorMessage("");

      const response = await axiosInstance.post(
        "/tasks",
        newTask
      );

      if (response.data.success) {
        setIsModalOpen(false);

        // Return to first page after adding a task
        if (currentPage !== 1) {
          setCurrentPage(1);
        } else {
          await fetchTasks();
        }
      }

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Failed to create task"
      );

    } finally {
      setIsLoading(false);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      setErrorMessage("");

      const response = await axiosInstance.delete(
        `/tasks/${id}`
      );

      if (response.data.success) {
        // If this was the last task on the current page,
        // go back to the previous page.
        if (tasks.length === 1 && currentPage > 1) {
          setCurrentPage((prev) => prev - 1);
        } else {
          await fetchTasks();
        }
      }

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Failed to delete task"
      );
    }
  };

  // Update task status
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      setErrorMessage("");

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
      setErrorMessage(
        error.response?.data?.message ||
        "Failed to update task status"
      );
    }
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

            {/* Sort */}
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
                <TaskCard
                  key={task._id}
                  task={task}
                  onDelete={deleteTask}
                  onStatusChange={handleStatusChange}
                />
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
