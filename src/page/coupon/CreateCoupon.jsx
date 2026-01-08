// src/pages/CreateCoupon.jsx
import { useForm } from "react-hook-form";
import { server } from "../../api/database";

export function CreateCoupon() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {
        const res = await fetch(`${server}/coupon/addCoupon.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        if (result.status === "success") {
            alert("✅ تم إنشاء الكوبون بنجاح");
            reset(); // إعادة تعيين الحقول
        } else {
            alert("❌ فشل في إنشاء الكوبون");
        }
    };

    return (
        <div className="container py-5" style={{ maxWidth: 600 }}>
            <h4 className="mb-4 text-center">إنشاء كوبون خصم جديد</h4>
            <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm">
                <div className="mb-3">
                    <label className="form-label">اسم الكوبون</label>
                    <input
                        type="text"
                        className={`form-control ${errors.name ? "is-invalid" : ""}`}
                        {...register("name", { required: "الاسم مطلوب" })}
                        placeholder="مثال: SAVE10"
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">عدد مرات الاستخدام</label>
                    <input
                        type="number"
                        className={`form-control ${errors.count ? "is-invalid" : ""}`}
                        {...register("count", {
                            required: "العدد مطلوب",
                            min: { value: 1, message: "يجب أن يكون 1 على الأقل" }
                        })}
                    />
                    {errors.count && <div className="invalid-feedback">{errors.count.message}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">نسبة الخصم (%)</label>
                    <input
                        type="number"
                        className={`form-control ${errors.discount ? "is-invalid" : ""}`}
                        {...register("discount", {
                            required: "نسبة الخصم مطلوبة",
                            min: { value: 1, message: "الحد الأدنى 1%" },
                            max: { value: 100, message: "الحد الأقصى 100%" }
                        })}
                    />
                    {errors.discount && <div className="invalid-feedback">{errors.discount.message}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">تاريخ الانتهاء</label>
                    <input
                        type="date"
                        className={`form-control ${errors.exp ? "is-invalid" : ""}`}
                        {...register("exp", { required: "تاريخ الانتهاء مطلوب" })}
                    />
                    {errors.exp && <div className="invalid-feedback">{errors.exp.message}</div>}
                </div>

                <button className="btn btn-dark w-100">إنشاء الكوبون</button>
            </form>
        </div>
    );
}
