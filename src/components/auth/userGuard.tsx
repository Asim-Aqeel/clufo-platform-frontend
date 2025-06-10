import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const UserGuard = () => {
  const isAuthenticated = Boolean(localStorage.getItem('token')); // Replace with your auth logic

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default UserGuard;
