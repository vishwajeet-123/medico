import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader fullScreen={true} />;
  }

  if (!user) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to so we can send them back after they login.
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;