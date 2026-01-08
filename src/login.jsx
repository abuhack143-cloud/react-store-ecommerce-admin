import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "./context/adminContext";
import { server } from "./api/database"; // تأكد أن هذا موجود

export function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { setAdmin } = useAdmin();

  const SECRET = "$2y$10$VXzSxLHaZqjw37k"; // تحقق من الشيفرة في الرابط

  const handleSubmit = async (e) => {
    e.preventDefault();

    const urlCode = window.location.pathname.split("-").pop();
    if (urlCode !== SECRET) {
      alert("دخول غير مصرح 🚫");
      return;
    }

    try {
      const response = await fetch(`${server}/login.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();
      console.log(result)
      if (result.status === "success") {
        // حفظ البيانات في localStorage
        localStorage.setItem("admin_token", result.token);
        setAdmin(result.admin); // يتم حفظ الاسم والبريد والآي دي
        navigate("/dashboard");
      } else {
        alert(result.message || "فشل تسجيل الدخول ❌");
      }
    } catch (err) {
      console.error("خطأ:", err);
      alert("حدث خطأ في الاتصال بالخادم");
    }
  };

  return (
    <div className="container py-5 text-center">
      <h4 className="mb-4">تسجيل دخول الأدمن</h4>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "auto" }}>
        <input
          type="email"
          className="form-control mb-3"
          placeholder="البريد الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="btn btn-dark w-100">تسجيل الدخول</button>
      </form>
    </div>
  );
}
