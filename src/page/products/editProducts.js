import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { server, imageServer, authFetch, authFetchMulti } from '../../api/database';
import { FaWrench, FaSave, FaImage, FaTags, FaAlignLeft, FaBoxes, FaMoneyBillWave, FaTrashAlt, FaFileUpload, FaRuler } from 'react-icons/fa';
import { LoadingOverlay } from '../../api/loading';

export function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        item_name: '',
        item_price: '',
        item_discount_price: '',
        item_detail: '',
        item_count: '',
        nav_id: '',
        item_size: ''
    });
    const [mainImage, setMainImage] = useState(null);
    const [detailMedia, setDetailMedia] = useState([]);
    const [newExtraMedia, setNewExtraMedia] = useState([]);
    const [newExtraMediaCount, setNewExtraMediaCount] = useState(0);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        authFetch(`${server}/products/getAllCategories.php`)
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') setCategories(data.data);
            })
            .catch(err => console.error("Failed to fetch categories:", err));
    }, []);

    useEffect(() => {
        authFetch(`${server}/products/getProduct.php?id=${id}`)
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success' && data.data) {
                    setProduct(data.data);
                    setForm({
                        item_name: data.data.item_name || '',
                        item_price: data.data.item_price || '',
                        item_discount_price: (data.data.item_discount_price !== null && data.data.item_discount_price !== 0) ? data.data.item_discount_price : '',
                        item_detail: data.data.item_detail || '',
                        item_count: data.data.item_count || '',
                        nav_id: data.data.item_type || '',
                        item_size: data.data.item_size || ''
                    });
                    setDetailMedia(data.data.extra_images || []);
                } else {
                    alert("Failed to load product data or product not found.");
                    navigate('/admin/products');
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch product data:", err);
                setLoading(false);
                alert("Failed to load product data.");
            });
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'item_price' || name === 'item_discount_price') {
            setForm(prevForm => ({
                ...prevForm,
                [name]: value === '' ? '' : Math.max(0, parseFloat(value))
            }));
        } else {
            setForm(prevForm => ({ ...prevForm, [name]: value }));
        }
    };

    const handleNewMediaChange = (e, index) => {
        const file = e.target.files[0];
        if (!file) return;

        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/ogg'];
        if (!allowedTypes.includes(file.type)) {
            alert("⚠️ نوع الملف غير مدعوم. الرجاء رفع صور أو فيديوهات فقط.");
            return;
        }

        setNewExtraMedia(prev => {
            const updated = [...prev];
            updated[index] = file;
            return updated;
        });
    };

    const handleDeleteExistingMedia = async (mediaId) => {
        const confirmed = window.confirm("هل أنت متأكد أنك تريد حذف هذا الملف؟");
        if (!confirmed) return;

        try {
            const res = await authFetchMulti(`${server}/products/deleteDetailMedia.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ detail_id: mediaId, item_id: id })
            });
            const result = await res.json();

            if (result.status === "success") {
                alert("تم حذف الملف بنجاح.");
                setDetailMedia(prevMedia => prevMedia.filter(media => media.detail_id !== mediaId));
            } else {
                alert(`فشل حذف الملف: ${result.message || 'خطأ غير معروف'}`);
            }
        } catch (err) {
            console.error("خطأ في حذف الملف:", err);
            alert("حدث خطأ أثناء حذف الملف.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("id", id);
        formData.append("item_name", form.item_name);
        formData.append("item_price", form.item_price);
        formData.append("item_discount_price", form.item_discount_price === 0 ? '' : form.item_discount_price);
        formData.append("item_detail", form.item_detail);
        formData.append("item_count", form.item_count);
        formData.append("nav_id", form.nav_id);
        formData.append("item_size", form.item_size);

        if (mainImage) formData.append("item_image", mainImage);

        newExtraMedia.forEach((file) => {
            if (file) formData.append("detail_img[]", file);
        });

        try {
            const res = await authFetchMulti(`${server}/products/update.php`, {
                method: 'POST',
                body: formData
            });
            const result = await res.json();
            console.log("PHP Response:", result);
            if (result.status === 'success') {
                setLoading(false);
                alert('✅ تم تحديث المنتج');
                navigate('/products');
            } else {
                setLoading(false);
                alert(`❌ فشل في التحديث: ${result.message || 'خطأ غير معروف'}`);
            }
        } catch (err) {
            setLoading(false);
            console.error("Error updating product:", err);
            alert('❌ حدث خطأ أثناء التحديث.');
        }
    };

    if (loading) return <LoadingOverlay />;

    return (
        <div className="container py-4">
            <h2 className="mb-4"><FaWrench className="me-2" /> تعديل المنتج</h2>
            <form onSubmit={handleSubmit} className="card p-4 shadow-sm">

                <div className="mb-3">
                    <label className="form-label">القسم</label>
                    <select className="form-select" name="nav_id" value={form.nav_id} onChange={handleChange} required>
                        <option value="">اختر قسماً</option>
                        {categories.map(cat => (
                            <option key={cat.nav_id} value={cat.nav_id}>{cat.nav_link}</option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">اسم المنتج</label>
                    <input type="text" className="form-control" name="item_name" value={form.item_name} onChange={handleChange} required />
                </div>

                <div className="mb-3">
                    <label className="form-label"><FaTags className="me-1" /> السعر الأصلي</label>
                    <input type="number" step="0.01" className="form-control" name="item_price" value={form.item_price} onChange={handleChange} required />
                </div>

                <div className="mb-3">
                    <label className="form-label"><FaMoneyBillWave className="me-1" /> سعر الخصم (اختياري)</label>
                    <input type="number" step="0.01" className="form-control" name="item_discount_price" value={form.item_discount_price} onChange={handleChange} />
                    {form.item_discount_price !== '' && (
                        <button type="button" className="btn btn-sm btn-outline-secondary mt-2" onClick={() => setForm(prevForm => ({ ...prevForm, item_discount_price: '' }))}>إلغاء الخصم</button>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label"><FaAlignLeft className="me-1" /> الوصف</label>
                    <textarea className="form-control" name="item_detail" value={form.item_detail} onChange={handleChange} rows="3" required></textarea>
                </div>

                <div className="mb-3">
                    <label className="form-label"><FaBoxes className="me-1" /> الكمية</label>
                    <input type="text" className="form-control" name="item_count" value={form.item_count} onChange={handleChange} required />
                </div>

                <div className="mb-3">
                    <label className="form-label"><FaRuler className="me-1" /> قياس المنتج (اختياري)</label>
                    <input type="text" className="form-control" name="item_size" value={form.item_size} onChange={handleChange} />
                </div>

                <div className="mb-3">
                    <label className="form-label"><FaImage className="me-1" /> الصورة الرئيسية الحالية</label><br />
                    {product?.item_image && (
                        <img src={`${imageServer}${product.item_image}`} alt="الصورة الرئيسية" style={{ maxWidth: '200px', borderRadius: 8 }} />
                    )}
                    <input type="file" className="form-control mt-2" onChange={e => setMainImage(e.target.files[0])} accept="image/*" />
                </div>

                {/* الوسائط الإضافية */}
                <div className="mb-3">
                    <label className="form-label"><FaImage className="me-1" /> الوسائط الإضافية الحالية (صور/فيديوهات)</label>
                    <div className="d-flex flex-wrap gap-2">
                        {Array.isArray(detailMedia) && detailMedia.map((media, i) => (
                            <div key={media.detail_id} className="position-relative" style={{ width: '120px', height: '100px' }}>
                                {media.detail_type === 'video' ? (
                                    <video src={`${imageServer}${media.detail_image}`} controls style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 6 }} />
                                ) : (
                                    <img src={`${imageServer}${media.detail_image}`} alt={`Media ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 6 }} />
                                )}
                                <button type="button" className="btn btn-danger btn-sm position-absolute top-0 end-0 rounded-circle" style={{ width: '24px', height: '24px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'translate(25%, -25%)', zIndex: 10 }} onClick={() => handleDeleteExistingMedia(media.detail_id)} title="حذف">
                                    <FaTrashAlt style={{ fontSize: '12px' }} />
                                </button>
                            </div>
                        ))}
                        {Array.isArray(detailMedia) && detailMedia.length === 0 && (
                            <p className="text-muted">لا توجد وسائط إضافية حالياً.</p>
                        )}
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label">🔢 عدد الوسائط الإضافية الجديدة (صور/فيديوهات)</label>
                    <input type="number" className="form-control" min="0" value={newExtraMediaCount} onChange={e => {
                        const count = Math.max(0, parseInt(e.target.value));
                        setNewExtraMediaCount(count);
                        setNewExtraMedia(prev => {
                            const newArray = [...prev];
                            while (newArray.length < count) newArray.push(null);
                            if (newArray.length > count) newArray.length = count;
                            return newArray;
                        });
                    }} />
                </div>

                {newExtraMediaCount > 0 && (
                    <div className="mb-3">
                        <label className="form-label"><FaFileUpload className="me-1" /> اختر الوسائط الإضافية الجديدة</label>
                        <div className="row g-2">
                            {Array.from({ length: newExtraMediaCount }).map((_, i) => (
                                <div className="col-md-3" key={i}>
                                    <input type="file" className="form-control" onChange={e => handleNewMediaChange(e, i)} accept="image/*,video/*" required />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <button type="submit" className="btn btn-primary">
                    <FaSave className="me-1" /> حفظ التغييرات
                </button>
            </form>
        </div>
    );
}
