import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const UserGuard = () => {
   const userString = localStorage.getItem('user');
    let user = null;

    if (userString) {
      try {
        user = JSON.parse(userString);
        console.log('UserGuard user:', user);
      } catch (error) {
        console.log(error)
      }
    }

    const isAuthenticated = Boolean(localStorage.getItem('token') && !user.super_admin);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default UserGuard;
