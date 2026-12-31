import { useState, useEffect } from "react";
import {
  ListTodo,
  Clock,
  CheckCircle2
} from "lucide-react";

import axiosInstance from "../api/axiosInstance";

function Stats({ taskSwitch }) {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axiosInstance.get("/tasks/stats");

        setStats(response.data.data);
      } catch (error) {
        console.error("Error fetching statistics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return <p>Loading statistics...</p>;
  }

  return (
    <section className="stats-container" id="stats-section">

      <div className="stat-card stat-blue">
        <span className="stat-icon">
          <ListTodo size={26} />
        </span>
        <h3>Total Tasks: <span>{stats.total}</span></h3>
      </div>

      <div className="stat-card stat-amber">
        <span className="stat-icon">
          <Clock size={26} />
        </span>
        <h3>Pending Tasks: <span>{stats.pending}</span></h3>
      </div>

      <div className="stat-card stat-green">
        <span className="stat-icon">
          <CheckCircle2 size={26} />
        </span>
        <h3>Completed Tasks: <span>{stats.completed}</span></h3>
      </div>

      <button onClick={taskSwitch}>
        View Tasks
      </button>

    </section>
  );
}

export default Stats;