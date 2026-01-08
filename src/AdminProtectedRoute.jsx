// src/admin/AdminProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAdmin } from "./context/adminContext";


export function AdminProtectedRoute({ children }) {
  const { admin } = useAdmin();

  if (!admin) {
    return <Navigate to="/admin-login-$2y$10$VXzSxLHaZqjw37kTBWU53uFjwGO26dH8XGxhtAGvmTymBf9Q.ZS6q" />;
  }

  return children;
}
