// PaymentMethods.js
import { useEffect, useState } from "react";
import { server, imageServer, authFetch } from "../../api/database";

export function PaymentMethods() {
  const [payments, setPayments] = useState([]);
  const [beforeSelected, setBeforeSelected] = useState([]);
  const [afterSelected, setAfterSelected] = useState([]);

  useEffect(() => {
    authFetch(`${server}/payment/getPayments.php`)
      .then(res => res.json())
      .then(data => setPayments(data.data || []));
  }, []);

  const toggleSelection = (type, id) => {
    const update = (selected, setSelected) => {
      if (selected.includes(id)) {
        setSelected(selected.filter(i => i !== id));
      } else {
        setSelected([...selected, id]);
      }
    };
    type === 'before' ? update(beforeSelected, setBeforeSelected) : update(afterSelected, setAfterSelected);
  };

  const handleSubmit = () => {
    authFetch(`${server}/payment/saveMethods.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ before: beforeSelected, after: afterSelected })
    })
    .then(res => res.json())
    .then(data => alert(data.message || "✅ تم الحفظ"));
  };

  return (
    <div className="container py-4">
      <h4 className="mb-3">💳 إدارة طرق الدفع</h4>

      <div className="row">
        <div className="col-md-6">
          <h6>📦 قبل الاستلام</h6>
          {payments.map(p => (
            <div key={p.pay_id} className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                checked={beforeSelected.includes(p.pay_id)}
                onChange={() => toggleSelection('before', p.pay_id)}
              />
              <label className="form-check-label">
                <img src={imageServer + p.pay_image} alt="" style={{ width: 40, marginRight: 10 }} />
                {p.pay_name}
              </label>
            </div>
          ))}
        </div>

        <div className="col-md-6">
          <h6>🏠 عند الاستلام</h6>
          {payments.map(p => (
            <div key={p.pay_id} className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                checked={afterSelected.includes(p.pay_id)}
                onChange={() => toggleSelection('after', p.pay_id)}
              />
              <label className="form-check-label">
                <img src={imageServer + p.pay_image} alt="" style={{ width: 40, marginRight: 10 }} />
                {p.pay_name}
              </label>
            </div>
          ))}
        </div>
      </div>

      <button className="btn btn-primary mt-3" onClick={handleSubmit}>💾 حفظ الإعدادات</button>
    </div>
  );
}
