import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../services/api';
import { getToken } from '../utils/auth';
import DashboardButton from './DashboardButton';


const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const location = useLocation();

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const token = getToken();
      const res = await api.get('/agents', {
        headers: { Authorization: `Bearer ${token}` },
      });
      // setAgents(res.data);
    setAgents(res.data.agents); 
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || 'Failed to load agents');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this agent?')) return;

    try {
      await api.delete(`/agents/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setAgents((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed: ' + (err?.response?.data?.message || err.message));
    }
  };

  useEffect(() => {
    fetchAgents();
  }, [location]);

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Agents</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <Link to="/agents/new" style={{ display: 'inline-block', marginBottom: 12 }}>
        ➕ Add Agent
      </Link>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {agents.length > 0 ? (
            agents.map((agent) => (
              <tr key={agent._id}>
                <td>{agent.name}</td>
                <td>{agent.email}</td>
                <td>{agent.mobile}</td>
                <td>
                  <Link to={`/agents/edit/${agent._id}`} style={{ marginRight: 10 }}>
                    ✏️ Edit
                  </Link>
                  <button onClick={() => handleDelete(agent._id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No agents found</td>
            </tr>
          )}
        </tbody>
      </table>

      <DashboardButton />
    </div>
  );
};

export default Agents;