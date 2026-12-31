
import {
  LayoutDashboard,
  ListTodo,
  LogOut
} from "lucide-react";

function Sidebar({ dashboardPage, setDashboardPage, onLogout }) {
  return (
    <aside className="sidebar">
      <h2>Task Manager</h2>

      <ul>
        <li>
          <button
            className={dashboardPage === "stats" ? "active" : ""}
            onClick={() => setDashboardPage("stats")}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
        </li>

        <li>
          <button
            className={dashboardPage === "task" ? "active" : ""}
            onClick={() => setDashboardPage("task")}
          >
            <ListTodo size={18} />
            Tasks
          </button>
        </li>
      </ul>

      <button className="logout-btn" onClick={onLogout}>
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
