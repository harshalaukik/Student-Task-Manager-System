function TaskModal({ onClose, onAddTask, isLoading }) {
  function addTask(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const newTask = {
      title: formData.get("title").trim(),
      description: formData.get("description").trim()
    };

    if (newTask.title && newTask.description) {
      onAddTask(newTask);
    }
  }

  return (
    <section className="modal-overlay" id="modal-container">
      <div className="modal">
        <h1>New Task</h1>

        <form id="task-form" onSubmit={addTask}>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter task title"
            required
          />

          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="Enter task description"
            required
          />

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
              {isLoading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default TaskModal;