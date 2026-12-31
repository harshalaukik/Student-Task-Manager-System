
import { ClipboardList, Trash2 } from "lucide-react";

function TaskCard({ task, onDelete, onStatusChange }) {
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
    <div className="card-container">

      <div
        className={`task-icon ${
          task.status === "Completed" ? "done" : ""
        }`}
      >
        <ClipboardList />
      </div>

      <div className="task-text">
        <h1>{task.title}</h1>

        <p>{task.description}</p>

        <span className="task-created-at">
          {formatDate(task.createdAt)}
        </span>
      </div>

      <div className="task-options">

        <select
          className={`status-option ${
            task.status.toLowerCase()
          }`}
          value={task.status}
          onChange={(event) =>
            onStatusChange(task._id, event.target.value)
          }
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <button
          className="task-delete"
          onClick={() => onDelete(task._id)}
        >
          <Trash2 size={18} />
          Delete
        </button>

      </div>
    </div>
  );
}

export default TaskCard;
