// src/pages/admin/Users.js
import { useEffect, useState } from "react";
import { authFetch, server } from "../../api/database";
import { FaUsers, FaTrashAlt } from "react-icons/fa";
import { ModalConfirm } from "../../function/ModalConfirm";
export function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        authFetch(`${server}/users/getAllUsers.php`)
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    setUsers(data.data);
                }
                setLoading(false);
            });
    }, []);

    const handleDelete = async (id) => {
        // if (!window.confirm("❗ هل أنت متأكد من حذف المستخدم؟")) return;
        setShowModal(true);
        if (!showModal) return;
        const res = await authFetch(`${server}/users/deleteUser.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
        });
        const result = await res.json();

        if (result.status === "success") {
            setUsers(users.filter(user => user.user_id !== id));
        } else {
            alert("❌ فشل في حذف المستخدم");
        }
        setShowModal(false);
    };

    return (
        <div className="container py-4">
            <h2 className="mb-4"><FaUsers className="me-2" /> إدارة المستخدمين</h2>
            {loading ? (
                <p>جاري التحميل...</p>
            ) : users.length === 0 ? (
                <div className="alert alert-warning">لا يوجد مستخدمون</div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>الاسم</th>
                                <th>البريد الإلكتروني</th>
                                <th>رقم الهاتف</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u, index) => (
                                <tr key={u.user_id}>
                                    <td>{index + 1}</td>
                                    <td>{u.user_firstName}</td>
                                    <td>{u.user_email}</td>
                                    <td>{u.user_phone}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => handleDelete(u.user_id)}
                                        >
                                            <FaTrashAlt className="me-1" /> حذف
                                        </button>

                                    </td>
                                    <ModalConfirm
                                        show={showModal}
                                        title="تأكيد الحذف"
                                        message="هل أنت متأكد أنك تريد حذف هذا المستخدم؟"
                                        onConfirm={() => handleDelete(u.user_id)}
                                        onCancel={() => setShowModal(false)}
                                    />
                                </tr>

                            ))}
                        </tbody>
                    </table>
                </div>
            )}



        </div>
    );
}
