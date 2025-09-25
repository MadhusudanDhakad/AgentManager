// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import AgentForm from "./pages/AgentForm";
import PrivateRoute from "./components/PrivateRoute";
import Upload from "./pages/Upload";
import AgentDashboard from "./pages/AgentDashboard";
import { getAdmin } from "./utils/auth";
import Tasks from "./pages/Tasks";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            {/* {getAdmin() ?. role === 'admin' ? <Dashboard /> : <AgentDashboard />} */}
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/agents"
        element={
          <PrivateRoute>
            <Agents />
          </PrivateRoute>
        }
      />
      <Route
        path="/agents/new"
        element={
          <PrivateRoute>
            <AgentForm />
          </PrivateRoute>
        }
      />
      <Route
        path="/agents/edit/:id"
        element={
          <PrivateRoute>
            <AgentForm />
          </PrivateRoute>
        }
      />
      <Route 
        path="/tasks" 
        element={
          <PrivateRoute>
            <Tasks />
          </PrivateRoute>
        }
      />


      {/* fallback */}
      <Route
        path="*"
        element={<div style={{ padding: 24 }}>404 — Not Found</div>}
      />

      {/* Upload */}
      <Route
        path="/upload"
        element={
          <PrivateRoute>
            <Upload />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
