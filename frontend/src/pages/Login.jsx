// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { attachToken } from "../services/api";
import { setToken, setAdmin } from "../utils/auth";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, admin } = res.data;
      if (!token) throw new Error("No token returned");

      // persist token & admin info
      setToken(token);
      setAdmin(admin);
      attachToken(token);

      // redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error", err);
      // display friendly error
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.errors?.[0]?.msg ||
        err.message ||
        "Login failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Admin Login</h2>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label}>
          Email
          <input
            style={styles.input}
            type="email"
            value={email}
            placeholder="admin@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label style={styles.label}>
          Password
          <input
            style={styles.input}
            type="password"
            value={password}
            placeholder="Your password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    width: 360,
    padding: 24,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0,0,0,0.03)",
  },
  title: { margin: 0, marginBottom: 12, textAlign: "center" },
  label: { display: "block", marginBottom: 10, fontSize: 14, color: "#444" },
  input: {
    width: "100%",
    padding: "10px 8px",
    marginTop: 6,
    marginBottom: 6,
    boxSizing: "border-box",
  },
  button: { width: "100%", padding: "10px", marginTop: 12, cursor: "pointer" },
  error: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
};

export default Login;
