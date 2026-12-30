import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/auth";

const ProtectedRoute = () => {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
