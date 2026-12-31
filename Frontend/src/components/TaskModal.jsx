
import { useState } from "react";

function TaskModal({ onClose, onAddTask, isLoading }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Task title is required");
      return;
    }

    setError("");

    onAddTask({
      title: title.trim(),
      description: description.trim()
    });
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h1>Add New Task</h1>

        <form onSubmit={handleSubmit}>

          <label htmlFor="task-title">
            Task Title
          </label>

          <input
            id="task-title"
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <label htmlFor="task-description">
            Description
          </label>

          <input
            id="task-description"
            type="text"
            placeholder="Enter task description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          {error && (
            <p className="error">{error}</p>
          )}

          <div className="modal-actions">

            <button
              type="button"
              className="cancel"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Task"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default TaskModal;
