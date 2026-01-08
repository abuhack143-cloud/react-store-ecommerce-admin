import { useEffect, useState } from "react";
import { server, imageServer, authFetch, authFetchMulti } from "../../api/database";
import { FaClipboardCheck, FaShoppingCart } from "react-icons/fa";
import { Modal } from "react-bootstrap";

export function AddOrder() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        phone2: "",
        email: "",
        city: "",
        street: "",
        address: "",
        location: "",
        note: "",
        paymentType: "قبل الاستلام",
        paymentMethod: "",
        items: [],
        total: "",
    });

    const [cities, setCities] = useState([]);
    const [streets, setStreets] = useState([]);
    const [allStreets, setAllStreets] = useState([]);
    const [paymentMethods, setPaymentMethods] = useState([]);
    const [allItems, setAllItems] = useState([]);
    const [showModal, setShowModal] = useState(false);

    // 🔄 تحميل المدن والشوارع
    useEffect(() => {
        authFetch(`${server}/orders/getCities.php`)
            .then(res => res.json())
            .then(data => setCities(data.data || []));
        if (formData.city) {
            authFetch(`${server}/orders/getStreets.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ city: formData.city })
            })
                .then(res => res.json())
                .then(data => setAllStreets(data.data || []));
        }


        authFetch(`${server}/orders/getItems.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
        })
            .then(res => res.json())
            .then(data => setAllItems(data.data || []));
    }, []);

    // 🎯 تحميل طرق الدفع عند تغيير النوع
    useEffect(() => {
        if (!formData.paymentType) return;
        authFetch(`${server}/orders/getPaymentOptions.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type: formData.paymentType })
        })
            .then(res => res.json())
            .then(data => { setPaymentMethods(data.data || []); });
    }, [formData.paymentType]);

    // 🔁 عند تغيير المدينة
    useEffect(() => {
        const filtered = allStreets.filter(s => s.street_city === formData.city);
        setStreets(filtered);
    }, [formData.city, allStreets]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const toggleItem = (id) => {
        setFormData(prev => {
            const exists = prev.items.includes(id);
            return {
                ...prev,
                items: exists ? prev.items.filter(i => i !== id) : [...prev.items, id],
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await authFetchMulti(`${server}/orders/addOrder.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });
        const result = await res.json();
        if (result.status === "success") {
            alert("✅ تم إضافة الطلبية بنجاح");
            setFormData({ ...formData, items: [] });
        } else {
            alert("❌ فشل: " + result.message);
        }
    };

    const selectedCityName = cities.find(c => c.City_id === formData.city)?.City_name;

    return (
        <div className="container py-4">
            <h4 className="mb-4"><FaClipboardCheck className="me-2" /> إضافة طلبية جديدة</h4>
            <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-6"><input name="firstName" className="form-control" placeholder="الاسم الأول" onChange={handleChange} required /></div>
                <div className="col-md-6"><input name="lastName" className="form-control" placeholder="الاسم الأخير" onChange={handleChange} required /></div>
                <div className="col-md-6"><input name="phone" className="form-control" placeholder="الهاتف" onChange={handleChange} required /></div>
                <div className="col-md-6"><input name="phone2" className="form-control" placeholder="الهاتف الثاني" onChange={handleChange} /></div>
                <div className="col-md-6"><input name="email" type="email" className="form-control" placeholder="البريد الإلكتروني" onChange={handleChange} /></div>

                <div className="col-md-6">
                    <select name="city" className="form-select" onChange={handleChange}>
                        <option value="">اختر المدينة</option>
                        {cities.map((c) => <option key={c.City_id} value={c.City_id}>{c.City_name}</option>)}
                    </select>
                </div>
                {["بنغازي", "طرابلس"].includes(selectedCityName) && (
                    <div className="col-md-6">
                        <select name="street" className="form-select" onChange={handleChange}>
                            <option value="">اختر الشارع</option>
                            {streets.map(s => <option key={s.street_id} value={s.street_id}>{s.street_name}</option>)}
                        </select>
                    </div>
                )}

                <div className="col-md-6"><input name="address" className="form-control" placeholder="العنوان" onChange={handleChange} /></div>
                <div className="col-md-6"><input name="location" className="form-control" placeholder="رابط الموقع" onChange={handleChange} /></div>
                <div className="col-md-12"><textarea name="note" className="form-control" placeholder="ملاحظات" onChange={handleChange}></textarea></div>

                <div className="col-md-6">
                    <select name="paymentType" className="form-select" onChange={handleChange}>
                        <option value="before">قبل الاستلام</option>
                        <option value="after">بعد الاستلام</option>
                    </select>
                </div>
                <div className="col-md-6">
                    <select name="paymentMethod" className="form-select" onChange={handleChange}>
                        <option value="">اختر الطريقة</option>
                        <option value="نقدا">نقدا</option>
                        {paymentMethods.map((p, i) => <option key={i} value={p.payment_name}>{p.pay_name}</option>)}
                    </select>
                </div>

                <div className="col-md-12">
                    <button type="button" className="btn btn-outline-primary w-100" onClick={() => setShowModal(true)}>
                        <FaShoppingCart className="me-2" /> اختيار المنتجات ({formData.items.length})
                    </button>
                </div>

                <div className="col-md-6"><input name="total" type="number" className="form-control" placeholder="السعر الإجمالي" onChange={handleChange} /></div>
                <div className="col-12"><button type="submit" className="btn btn-primary w-100">إرسال</button></div>
            </form>

            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>اختر المنتجات</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="row">
                        {allItems.map((item) => (
                            <div className="col-md-6 mb-3" key={item.item_id}>
                                <div className="form-check border p-2 rounded">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id={`item-${item.item_id}`}
                                        checked={formData.items.includes(item.item_id)}
                                        onChange={() => toggleItem(item.item_id)}
                                    />
                                    <label className="form-check-label d-flex align-items-center" htmlFor={`item-${item.item_id}`}>
                                        <img src={`${imageServer}${item.item_image}`} alt={item.item_name} width="200" className="me-2" />
                                        {item.item_name}
                                    </label>
                                </div>
                            </div>
                        ))}
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    );
}
