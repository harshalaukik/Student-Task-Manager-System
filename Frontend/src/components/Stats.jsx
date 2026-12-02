import { ListTodo, Clock, CheckCircle2 } from "lucide-react";

// Reads the same "tasks" list that Task.jsx saves in localStorage
function getTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch {
    return [];
  }
}

function Stats() {
  const tasks = getTasks();
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;


  return (
    <>
      <section className="stats-container" id="stats-section">
        <div className="stat-card stat-blue">
          <span className="stat-icon"><ListTodo size={26} /></span>
          <h3>
            Total Tasks: <span>{total}</span>
          </h3>
        </div>

        <div className="stat-card stat-amber">
          <span className="stat-icon"><Clock size={26} /></span>
          <h3>
            Pending Tasks: <span>{pending}</span>
          </h3>
        </div>

        <div className="stat-card stat-green">
          <span className="stat-icon"><CheckCircle2 size={26} /></span>
          <h3>
            Completed Tasks: <span>{completed}</span>
          </h3>
        </div>
      </section>

      
    </>
  );
}

export default Stats;
