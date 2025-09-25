import React, { useEffect, useState } from "react";
import api from "../services/api";
import { getToken } from "../utils/auth";
import DashboardButton from "./DashboardButton";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks", {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        // setTasks(res.data);
        console.log("Tasks API response:", res.data); 

        // Normalize response
        const data = res.data;
        if (Array.isArray(data)) {
            setTasks(data);
        } else if (Array.isArray(data.tasks)) {
            setTasks(data.tasks);
        } else {
            setTasks([]); // fallback
        }


        // Adjust depending on API shape
        // setTasks(Array.isArray(res.data) ? res.data : res.data.tasks || []);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to fetch tasks");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Manage Tasks</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Assigned To</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id}>
                <td>{task.name}</td>
                <td>{task.status}</td>
                <td>{task.assignedTo?.name || task.agent?.name || "Unassigned"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <DashboardButton />
    </div>
  );
};

export default Tasks;