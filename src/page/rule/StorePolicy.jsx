import { useEffect, useState } from "react";
import { authFetch, authFetchMulti, server } from "../../api/database";
import { FaSave } from "react-icons/fa";

export function StorePolicy() {
  const [form, setForm] = useState({
    rule_privacy: "",
    rule_return: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authFetch(`${server}/footer/getPolicies.php`)
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setForm({
            rule_privacy: data.data.rule_privacy,
            rule_return: data.data.rule_return,
          });
        }
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("rule_privacy", form.rule_privacy);
    formData.append("rule_return", form.rule_return);

    const res = await authFetchMulti(`${server}/footer/savePolicies.php`, {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    if (result.status === "success") {
      alert("✅ تم حفظ السياسات بنجاح");
    } else {
      alert("❌ حدث خطأ أثناء الحفظ");
    }
  };

  if (loading) return <p>جاري تحميل السياسات...</p>;

  return (
    <div className="container py-4">
      <h3 className="mb-4">📝 إدارة سياسات المتجر</h3>
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label">سياسة الخصوصية</label>
          <textarea
            name="rule_privacy"
            className="form-control"
            rows="6"
            value={form.rule_privacy}
            onChange={handleChange}
            placeholder="اكتب سياسة الخصوصية هنا..."
            style={{ whiteSpace: "pre-wrap" }}
            required
          ></textarea>
        </div>
        <div className="mb-3">
          <label className="form-label">سياسة الإستبدال والإسترجاع</label>
          <textarea
            name="rule_return"
            className="form-control"
            rows="6"
            value={form.rule_return}
            onChange={handleChange}
            placeholder="اكتب سياسة الاستبدال والاسترجاع هنا..."
            style={{ whiteSpace: "pre-wrap" }}
            required
          ></textarea>
        </div>
        <button className="btn btn-primary">
          <FaSave className="me-2" />
          حفظ السياسات
        </button>
      </form>

    </div>
  );
}
