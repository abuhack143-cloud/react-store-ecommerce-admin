// src/admin/AdminGuard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { server } from "./api/database";


export function AdminGuard({ children }) {
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      navigate("/admin-login-$2y$10$VXzSxLHaZqjw37kTBWU53uFjwGO26dH8XGxhtAGvmTymBf9Q.ZS6q");
      return;
    } 

    fetch(`${server}/verifyToken.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status !== "success") {
          localStorage.removeItem("admin_token");
          navigate("/admin-login-$2y$10$VXzSxLHaZqjw37kTBWU53uFjwGO26dH8XGxhtAGvmTymBf9Q.ZS6q");
        } else {
          setChecking(false);
        }
      })
      .catch(() => {
        navigate("/admin-login-$2y$10$VXzSxLHaZqjw37kTBWU53uFjwGO26dH8XGxhtAGvmTymBf9Q.ZS6q");
      });
  }, [navigate]);

  if (checking) return <div className="text-center py-5">جاري التحقق من التوكن...</div>;

  return children;
}
