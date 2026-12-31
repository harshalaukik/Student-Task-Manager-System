
import { useState } from "react";

import Task from "./Task";
import Stats from "../components/Stats";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard({ onLogout, user }) {

  const [dashboardPage, setDashboardPage] = useState("stats");

  return (
    <div className="container">

      {/* Sidebar */}
      <Sidebar
        dashboardPage={dashboardPage}
        setDashboardPage={setDashboardPage}
        onLogout={onLogout}
      />

      {/* Main content */}
      <main className="main-content">

        {/* Navbar */}
        <Navbar username={user?.username} />

        {/* Dashboard page */}
        {dashboardPage === "stats" && (
          <Stats
            taskSwitch={() => setDashboardPage("task")}
          />
        )}

        {/* Task page */}
        {dashboardPage === "task" && (
          <Task />
        )}

      </main>

    </div>
  );
}

export default Dashboard;
