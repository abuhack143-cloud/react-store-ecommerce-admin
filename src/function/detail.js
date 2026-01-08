import { UsePost, server, imageServer, authFetch } from '../api/database';
import { LoadingOverlay } from '../api/loading';
import { useContext } from 'react';
import { ModalContext } from '../context/modalContext';
import { FaEdit, FaTrashAlt, FaTags } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

export function Detail() {
    const { modal, closeModal, data: product, selectedId: id } = useContext(ModalContext);
    // Assuming detail.php fetches main image and extra images
    const { data: images, loading } = UsePost(`${server}/products/detail.php`, { idimg: id });
    const navigate = useNavigate();

    // --- NEW: Helper function to render price with discount logic ---
    const renderPrice = (item) => {
        // Check if there's a valid discount price (not null/empty and less than original price)
        if (item.item_discount_price != null && item.item_discount_price !== '' && parseFloat(item.item_discount_price) < parseFloat(item.item_price)) {
            return (
                <div className='d-flex flex-column align-items-start'>
                    <p className='fs-5 text-muted mb-0' style={{ textDecoration: 'line-through' }}>
                        {item.item_price} د.ل
                    </p>
                    <p className='fs-4 fw-bold text-danger mb-0'> {/* Slightly larger font for main product price */}
                        {item.item_discount_price} د.ل
                    </p>
                </div>
            );
        } else {
            // If no discount, show original price only
            return <p className='fs-4 fw-bold'>{item.item_price} د.ل</p>;
        }
    };
    // -------------------------------------------------------------------

    if (loading || !product) return <LoadingOverlay />;

    // ✅ حذف المنتج
    const handleDelete = async () => {
        const confirmed = window.confirm("هل أنت متأكد أنك تريد حذف هذا المنتج؟");
        if (!confirmed) return;

        try {
            const res = await authFetch(`${server}/products/delete.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: product.item_id }),
            });
            const result = await res.json();
            if (result.status === "success") {
                alert("تم حذف المنتج بنجاح");
                closeModal();
                // يمكنك إعادة تحميل الصفحة أو تحديث المنتجات
                window.location.reload(); // أو استخدم state داخلي
            } else {
                alert("فشل حذف المنتج");
            }
        } catch (err) {
            console.error("خطأ في الحذف:", err);
            alert("حدث خطأ أثناء الحذف");
        }
    };

    // ✅ تعديل المنتج
    const handleEdit = () => {
        navigate(`/edit-product/${product.item_id}`);
    };

    // ✅ تعديل القسم (اختياري – حالياً مجرد تنبيه)
    const handleEditCategory = () => {
        navigate(`/edit-category/${product.item_id}`);
    };


    return (
        modal && (
            <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
                <div className="modal-dialog modal-xl modal-dialog-scrollable modal-fullscreen-sm-down">
                    <div className="modal-content rounded-4 shadow">
                        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
                            <h5 className="mb-0">{product.item_name}</h5>
                            <button onClick={closeModal} className="btn-close"></button>
                        </div>
                        <div className="row g-3 p-3">
                            <div className="col-md-5">
                                <div id="carouselProduct" className="carousel slide" data-bs-ride="false">
                                    <div className="carousel-inner">
                                        <div className="carousel-item active">
                                            <img src={imageServer + product.item_image} className="d-block w-100" style={{ objectFit: 'contain', height: 300 }} alt="main" />
                                        </div>
                                        {images.map((img, i) => (
                                            <div className="carousel-item" key={i}>
                                                <img src={imageServer + img.detail_image} className="d-block w-100" style={{ objectFit: 'contain', height: 300 }} alt="slide" />
                                            </div>
                                        ))}
                                    </div>
                                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselProduct" data-bs-slide="prev">
                                        <span className="carousel-control-prev-icon"></span>
                                    </button>
                                    <button className="carousel-control-next" type="button" data-bs-target="#carouselProduct" data-bs-slide="next">
                                        <span className="carousel-control-next-icon"></span>
                                    </button>
                                </div>
                            </div>

                            <div className="col-md-7">
                                {renderPrice(product)} {/* Use the helper function here for the main product price */}
                                <p className='text-muted'>
                                    {product?.item_count > 0 ? `متوفر بالحجز (${product.item_count})` : product?.item_count === "unlimit" ? "متوفر بالحجز" : "غير متوفر"}
                                </p>
                                <p>{product.item_detail}</p>

                                <div className="d-flex flex-wrap gap-2 mt-3">
                                    <div className="d-flex gap-2 w-100 justify-content-between mt-3">
                                        <button className="btn btn-outline-primary flex-fill" onClick={handleEdit}><FaEdit /> تعديل</button>
                                        <button className="btn btn-outline-danger flex-fill" onClick={handleDelete}><FaTrashAlt /> حذف</button>
                                        <button className="btn btn-outline-warning flex-fill" onClick={handleEditCategory}><FaTags /> تعديل القسم</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    );
}