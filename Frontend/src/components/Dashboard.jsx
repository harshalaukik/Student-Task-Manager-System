import { useState, useEffect } from "react";
import Task from "./Task";
import Stats from "./Stats";
import { LayoutDashboard, ListTodo, LogOut } from "lucide-react";
import axiosInstance from "../api/axiosInstance";



function Dashboard({ onLogout }) {

  const [tasks, setTasks] = useState([]);

useEffect(() => {
  const fetchTasks = async () => {
    try {
      const response = await axiosInstance.get("/tasks");

      if (response.data.success) {
        setTasks(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  };

  fetchTasks();
}, []);
  const [dashboardPage, setDashboardPage] = useState("stats");

  
  
const taskSwitch = ()=>{
setDashboardPage("task");
}
const statSwitch = ()=>{
  setDashboardPage("stats");
}
  return (
    <div className="container">
      <aside className="sidebar">
        <ul>
          <li>
            <a href="#" id="dashboard-link" onClick={(e)=>{
              e.preventDefault(); statSwitch();}} >
             <LayoutDashboard size={14}/> DASHBOARD
            </a>
          </li>
          <li>
            <a href="#" id="task-link" onClick={(e)=>{
              e.preventDefault(); taskSwitch();}}>
              <ListTodo size={14}/> TASK
            </a>
          </li>
        </ul>

        <ul>
          <li>
            <button type="button" className="logout-btn" onClick={onLogout}>
                <LogOut size={14} /> Logout
            </button>
          </li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="welcome">
          <h1>Welcome, User!</h1>
        </header>
        {dashboardPage === "stats" && (
          <Stats
         taskSwitch={() => {
              setDashboardPage("task");
            }}
          />
        )}

     {dashboardPage === "task" && <Task />}
      </main>
    </div>
  );
}

export default Dashboard;
