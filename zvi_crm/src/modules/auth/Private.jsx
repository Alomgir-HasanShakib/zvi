import { Navigate } from "react-router-dom";

const Private = ({ children }) => {
  const isAuthenticated = localStorage.getItem("authToken"); // Example auth logic

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default Private;
