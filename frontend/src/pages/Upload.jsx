import React, { useState } from 'react';
import api from '../services/api';
import { getToken } from '../utils/auth';
import DashboardButton from './DashboardButton';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select a CSV file.');
      return;
    }

    setLoading(true);
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await api.post('/upload', formData, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage(res.data.message || 'Upload successful!');
      setLeads(res.data.leads || []);
    } catch (err) {
      console.error(err);
      setMessage(err?.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload & Distribute Leads</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input type="file" accept=".csv" onChange={handleFileChange} />
        <button type="submit" disabled={loading} style={{ marginLeft: 10 }}>
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </form>

      {message && <p>{message}</p>}

      {leads.length > 0 && (
        <div>
          <h3>Distributed Leads</h3>
          <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Agent Assigned</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, idx) => (
                <tr key={idx}>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.assignedTo?.name || 'Unassigned'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}


      <DashboardButton />
    </div>
  );
};

export default Upload;