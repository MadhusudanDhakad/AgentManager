// src/components/PrivateRoute.jsx
import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { getToken } from '../utils/auth';
import api, { attachToken } from '../services/api';

const PrivateRoute = ({ children }) => {
  const token = getToken();
  if (token) {
    // make sure axios has the token for any API calls from protected pages
    attachToken(token);
    return children;
  }
  return <Navigate to="/login" replace />;

  
    // useEffect(() => {
    //     if (token) {
    //         attachToken(token);
    //     }
    // }, [token]);

    // if (!token) {
    //     return <Navigate to="/login" replace />;
    // }

    // return children;
};

export default PrivateRoute;