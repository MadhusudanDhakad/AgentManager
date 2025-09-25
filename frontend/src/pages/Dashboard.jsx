import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { clearAuth, getAdmin } from "../utils/auth";
import api, { attachToken } from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const admin = getAdmin();

  const handleLogout = () => {
    clearAuth();
    attachToken(null);
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: 24 }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Dashboard</h1>
        <div>
          <span style={{ marginRight: 12 }}>{admin?.email}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main style={{ marginTop: 24 }}>
        <p>
          Welcome to the admin dashboard. This is a placeholder page — we will
          build the full dashboard in Step 8.
        </p>
        {/* 👇 Added navigation section */}
        <nav style={{ marginTop: 20 }}>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: 16 }}>
              <Link to="/agents">👤 Manage Agents</Link>
            </li>
            <li style={{ marginBottom: 16 }}>
              <Link to="/upload">🔃 Upload & Distribute Leads</Link>
            </li>
            <li style={{ marginBottom: 16 }}>
              <Link to="/tasks">📂 Manage Tasks</Link>
            </li>
            {/* <li style={{ marginBottom: 16 }}>
              <button onClick={handleLogout}>Logout</button>
            </li> */}
          </ul>
        </nav>
      </main>
    </div>
  );
};

export default Dashboard;