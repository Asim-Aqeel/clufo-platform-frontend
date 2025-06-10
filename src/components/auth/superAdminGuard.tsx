import { Navigate, Outlet } from 'react-router-dom';

const SuperAdminGuard = () => {
  try {
    const userString = localStorage.getItem('user');
    let user = null;

    if (userString) {
      try {
        user = JSON.parse(userString);
      } catch (error) {
        console.log(error)
      }
    }

    const isAuthenticated = Boolean(localStorage.getItem('token') && user?.super_admin);

    if (!isAuthenticated) {
      return <Navigate to="/" replace />;
    }

    return <Outlet />;
  } catch (error) {
    console.error("AuthGuard error:", error);
    return <Navigate to="/" replace />;
  }
};

export default SuperAdminGuard;