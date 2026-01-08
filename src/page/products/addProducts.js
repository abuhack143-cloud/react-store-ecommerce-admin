import React, { useState, useEffect } from "react";
import { authFetch, authFetchMulti, server } from "../../api/database";
import {
    FaImage, FaTags, FaBoxOpen, FaAlignLeft, FaInfinity,
    FaVideo, FaFileUpload
} from "react-icons/fa";
import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { BiCategory } from "react-icons/bi";
import { FiShoppingBag } from "react-icons/fi";


export function AddProduct() {
    const [name, setName] = useState("");
    const [image, setImage] = useState(null);
    const [price, setPrice] = useState("");
    const [count, setCount] = useState("");
    const [detail, setDetail] = useState("");
    const [navId, setNavId] = useState("");
    const [extraMedia, setExtraMedia] = useState([]);
    const [navLinks, setNavLinks] = useState([]);
    const [unlimited, setUnlimited] = useState(false);
    const [extraMediaCount, setExtraMediaCount] = useState(0);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [size, setSize] = useState(""); // قياس المنتج

    useEffect(() => {
        authFetch(`${server}/products/navlinks.php`)
            .then(res => res.json())
            .then(data => setNavLinks(data.data || []))
            .catch(err => console.error("Error fetching navlinks:", err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setLoading(true);

        let tempErrors = {};
        if (!name.trim()) tempErrors.name = "اسم المنتج مطلوب";
        if (!image) tempErrors.image = "يرجى رفع صورة المنتج الرئيسية";
        if (!price || parseFloat(price) <= 0) tempErrors.price = "السعر مطلوب ويجب أن يكون أكبر من 0";
        if (!unlimited && (!count || parseInt(count) <= 0)) tempErrors.count = "الكمية مطلوبة ويجب أن تكون أكبر من 0";
        if (!detail.trim()) tempErrors.detail = "تفاصيل المنتج مطلوبة";
        if (!navId) tempErrors.navId = "يجب اختيار القسم";

        if (extraMediaCount > 0) {
            for (let i = 0; i < extraMediaCount; i++) {
                if (!extraMedia[i]) {
                    tempErrors[`extraMedia_${i}`] = `الوسائط الإضافية رقم ${i + 1} مطلوبة`;
                }
            }
        }

        setErrors(tempErrors);
        if (Object.keys(tempErrors).length > 0) {
            setLoading(false);
            return;
        }

        const formData = new FormData();
        formData.append("item_name", name);
        formData.append("item_image", image);
        formData.append("item_price", price);
        formData.append("item_count", unlimited ? "unlimit" : count);
        formData.append("item_detail", detail);
        formData.append("item_type", navId);
        formData.append("item_size", size);

        extraMedia.forEach(file => {
            if (file) formData.append('detail_img[]', file);
        });
        try {
            const res = await authFetchMulti(`${server}/products/addProduct.php`, {
                method: "POST",
                body: formData,
            });

            const text = await res.text();
            const json = JSON.parse(text);

            if (json.status === 'success') {
                alert("✅ تم إضافة المنتج بنجاح");
                window.location.replace("/admin/addProducts");
            } else {
                alert(`❌ فشل في الإضافة: ${json.message || 'خطأ غير معروف'}`);
                console.error("PHP Error Response:", json);
            }
        } catch (err) {
            console.error("📡 خطأ في الاتصال:", err);
            alert("تعذر الاتصال بالسيرفر.");
        } finally {
            setLoading(false);
        }
    };

    const handleExtraMediaChange = (e, index) => {
        const files = [...extraMedia];
        files[index] = e.target.files[0];
        setExtraMedia(files);
    };

    //   if (loading) return <LoadingOverlay />;

    return (
        <div className="container py-4">
            <h4 className="mb-4 text-primary">
                <FiShoppingBag className="me-2 text-success" />
                إضافة منتج جديد
            </h4>
            <form onSubmit={handleSubmit} className="row g-3 needs-validation" noValidate>

                <div className="col-md-6">
                    <label className="form-label"><MdOutlineDriveFileRenameOutline className="me-1 text-info" /> اسم المنتج</label>
                    <input type="text" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={name} onChange={e => setName(e.target.value)} />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                <div className="col-md-6">
                    <label className="form-label"><FaImage className="me-1 text-warning" /> صورة المنتج الرئيسية</label>
                    <input type="file" className={`form-control ${errors.image ? "is-invalid" : ""}`} onChange={e => setImage(e.target.files[0])} accept="image/*" />
                    {errors.image && <div className="invalid-feedback">{errors.image}</div>}
                </div>

                <div className="col-md-4">
                    <label className="form-label"><FaTags className="me-1 text-danger" /> السعر</label>
                    <input type="number" step="0.01" min="0.01" className={`form-control ${errors.price ? "is-invalid" : ""}`} value={price} onChange={e => setPrice(e.target.value)} />
                    {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                </div>

                <div className="col-md-4">
                    <label className="form-label"><FaBoxOpen className="me-1 text-success" /> الكمية</label>
                    <div className="input-group">
                        <input
                            type="number"
                            className={`form-control ${errors.count ? "is-invalid" : ""}`}
                            value={unlimited ? "" : count}
                            onChange={e => setCount(e.target.value)}
                            disabled={unlimited}
                            placeholder={unlimited ? "بلا حدود" : ""}
                            min="0"
                        />
                        <div className="input-group-text">
                            <input
                                type="checkbox"
                                checked={unlimited}
                                onChange={() => {
                                    setUnlimited(!unlimited);
                                    if (!unlimited) setCount("unlimit");
                                    else setCount("");
                                }}
                            />
                            <span className="ms-2"><FaInfinity title="بلا حدود" /></span>
                        </div>
                        {errors.count && <div className="invalid-feedback d-block">{errors.count}</div>}
                    </div>
                </div>

                <div className="col-md-4">
                    <label className="form-label"><BiCategory className="me-1 text-primary" /> القسم</label>
                    <select className={`form-select ${errors.navId ? "is-invalid" : ""}`} value={navId} onChange={e => setNavId(e.target.value)}>
                        <option value="">-- اختر القسم --</option>
                        {navLinks.map(nav => (
                            <option key={nav.nav_id} value={nav.nav_id}>{nav.nav_link}</option>
                        ))}
                    </select>
                    {errors.navId && <div className="invalid-feedback">{errors.navId}</div>}
                </div>
                <div className="col-md-4">
                    <label className="form-label"><MdOutlineDriveFileRenameOutline className="me-1 text-primary" /> قياس المنتج (اختياري)</label>
                    <input
                        type="text"
                        className="form-control"
                        value={size}
                        onChange={e => setSize(e.target.value)}
                        placeholder="مثال: XL أو 15x30cm"
                    />
                </div>

                <div className="col-12">
                    <label className="form-label"><FaAlignLeft className="me-1 text-secondary" /> تفاصيل المنتج</label>
                    <textarea className={`form-control ${errors.detail ? "is-invalid" : ""}`} rows="4" value={detail} onChange={e => setDetail(e.target.value)} />
                    {errors.detail && <div className="invalid-feedback">{errors.detail}</div>}
                </div>

                <div className="col-md-4">
                    <label className="form-label"><FaFileUpload className="me-1 text-info" /> عدد الوسائط الإضافية</label>
                    <input
                        type="number"
                        className="form-control"
                        min="0"
                        value={extraMediaCount}
                        onChange={e => {
                            const count = parseInt(e.target.value);
                            setExtraMediaCount(count >= 0 ? count : 0);
                            setExtraMedia(Array(count).fill(null));
                        }}
                    />
                </div>

                {extraMediaCount > 0 && (
                    <div className="col-12">
                        <label className="form-label"><FaVideo className="me-1 text-dark" /> اختر الوسائط الإضافية (صور أو فيديوهات)</label>
                        <div className="row g-2">
                            {Array.from({ length: extraMediaCount }).map((_, i) => (
                                <div className="col-md-3" key={i}>
                                    <input
                                        type="file"
                                        className={`form-control ${errors[`extraMedia_${i}`] ? "is-invalid" : ""}`}
                                        onChange={e => handleExtraMediaChange(e, i)}
                                        accept="image/*,video/*"
                                        required
                                    />
                                    {errors[`extraMedia_${i}`] && <div className="invalid-feedback">{errors[`extraMedia_${i}`]}</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="col-12">
                    <button type="submit" className="btn btn-success px-4" disabled={loading}>
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                جارٍ الحفظ...
                            </>
                        ) : (
                            "حفظ المنتج"
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
