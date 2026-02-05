import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { getRemainingTime, isTokenValid } from "@/auth/authHelp";
import LocalStorageService from "@/utils/localStorage";

const PrivateRoute = () => {
  const token = LocalStorageService.getToken();
  const navigate = useNavigate();

  

  // Logout handler function
  const handleLogout = () => {
    LocalStorageService.clearAuthData(); // Clear local storage
    navigate("/signin", { replace: true }); // Redirect to Sign In page
  };

  // Manage token expiration and auto-logout
  useEffect(() => {
    if (!token) {
      handleLogout(); // No token, logout immediately
      return;
    }

    if (isTokenValid(token)) {
      const remainingTime = getRemainingTime(token);

      // Auto-logout when token expires
      const logoutTimer = setTimeout(handleLogout, remainingTime);

      // Cleanup timer on component unmount
      return () => clearTimeout(logoutTimer);
    } else {
      handleLogout(); // Invalid token, logout immediately
    }
  }, [token, navigate]);

  // Prevent rendering until redirection or token validation
  if (!token || !isTokenValid(token)) {
    return null;
  }

  return <Outlet />; // Render child routes if token is valid
};

export default PrivateRoute;
