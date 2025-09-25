import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { getToken } from "../utils/auth";
import DashboardButton from "./DashboardButton";

const AgentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // if editing, id is set
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // fetch agent if editing
  useEffect(() => {
    if (isEdit) {
      api
        .get(`/agents/${id}`, { headers: { Authorization: `Bearer ${getToken()}` } })
        .then((res) => {
          // const agent = res.data.find((a) => a._id === id);
          const agent = res.data;
          if (agent) {
            setFormData({
              name: agent.name,
              email: agent.email,
              mobile: agent.mobile,
              password: "",
            });
          }
        })
        .catch((err) => {
          console.error(err);
          setError("Failed to load agent");
          alert(err.response?.data?.message || "Failed to load agent");
        });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError(null);

  try {
    const payload = { 
      name: formData.name, 
      email: formData.email, 
      mobile: formData.mobile 
    };
    if (formData.password) {
      payload.password = formData.password; // only add if not empty
    }

    if (isEdit) {
      await api.put(`/agents/${id}`, payload, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
    } else {
      await api.post('/agents', payload, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
    }

    navigate('/agents'); // go back to agents list
  } catch (err) {
    console.error("Error creating agent:", err.response?.data || err.message);
    setError(err?.response?.data?.errors?.[0]?.msg || err?.response?.data?.message || 'Operation failed');
    alert(err?.response?.data?.errors?.[0]?.msg || err?.response?.data?.message || "Failed to save agent");
  }
};

  return (
    <div style={{ padding: 20 }}>
      <h2>{isEdit ? "Edit Agent" : "Add Agent"}</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
        <label style={{ display: "block", marginBottom: 8 }}>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
        <label style={{ display: "block", marginBottom: 8 }}>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label style={{ display: "block", marginBottom: 8 }}>
          Mobile:
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            required
          />
        </label>
        {!isEdit && (
          <label style={{ display: "block", marginBottom: 8 }}>
            Password:
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>
        )}
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
      </form>

      <DashboardButton />
    </div>
  );
};

export default AgentForm;
