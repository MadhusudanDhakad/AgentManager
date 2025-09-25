import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { getToken } from '../utils/auth';
import DashboardButton from './DashboardButton';

const AgentDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLeads = async () => {
    try {
      const res = await api.get('/agents', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      // const res = await api.get('/leads/my-leads', {
      //   headers: { Authorization: `Bearer ${getToken()}` },
      // });
      setLeads(res.data);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || 'Failed to load leads');
    } finally {
      setLoading(false);
    }


    // try {
    //   const res = await api.get("/agents", {
    //     headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    //   });
    //   setAgents(res.data);
    // } catch (err) {
    //   if (err.response?.status === 401) {
    //     alert("Session expired, please login again.");
    //     navigate("/login");
    //   } else {
    //     alert("Something went wrong while fetching agents.");
    //   }
    // }
  };


  useEffect(() => {
    fetchLeads();
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>My Leads</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {leads.length > 0 ? (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, idx) => (
              <tr key={idx}>
                <td>{lead.name}</td>
                <td>{lead.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No leads assigned to you yet.</p>
      )}

      <DashboardButton />
    </div>
  );
};

export default AgentDashboard;