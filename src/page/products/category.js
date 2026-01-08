import React, { useEffect, useState } from "react";
import { authFetch, server } from "../../api/database";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { HiFolderOpen, HiOutlineFolderAdd } from "react-icons/hi"; // استيراد أيقونة

export function Categories() {
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState("");
    const [editId, setEditId] = useState(null);
    const [editValue, setEditValue] = useState("");

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = () => {
        authFetch(`${server}/products/navlinks.php`)
            .then(res => res.json())
            .then(data => setCategories(data.data || []));
    };

    const handleAdd = () => {
        if (!newCategory.trim()) return;
        authFetch(`${server}/Category/addCategory.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nav_link: newCategory })
        })
            .then(res => res.json())
            .then(() => {
                setNewCategory("");
                fetchCategories();
            });
    };

    const handleEdit = (id, value) => {
        authFetch(`${server}/Category/updateCategory.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nav_id: id, nav_link: value })
        })
            .then(res => res.json())
            .then(() => {
                setEditId(null);
                fetchCategories();
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm("هل أنت متأكد من حذف القسم؟")) return;
        authFetch(`${server}/Category/deleteCategory.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nav_id: id })
        })
            .then(res => res.json())
            .then((data) => {

                fetchCategories()
            });
    };

    return (
        <div className="container py-4">
            <h4 className="mb-4"><HiFolderOpen className="me-2" /> إدارة الأقسام</h4>

            <div className="mb-4 d-flex flex-column flex-md-row gap-2">
                <input
                    type="text"
                    className="form-control"
                    placeholder="اسم القسم الجديد"
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                />
                <button className="btn btn-primary" onClick={handleAdd}>
                    <HiOutlineFolderAdd className="me-1" /> إضافة
                </button>
            </div>

            <div className="table-responsive">
                <table className="table table-bordered text-center align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>#</th>
                            <th>اسم القسم</th>
                            <th>التحكم</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((cat, i) => (
                            <tr key={cat.nav_id}>
                                <td>{i + 1}</td>
                                <td>
                                    {editId === cat.nav_id ? (
                                        <input
                                            className="form-control"
                                            value={editValue}
                                            onChange={e => setEditValue(e.target.value)}
                                        />
                                    ) : (
                                        cat.nav_link
                                    )}
                                </td>
                                <td>
                                    {editId === cat.nav_id ? (
                                        <button
                                            className="btn btn-success btn-sm me-2 mx-2"
                                            onClick={() => handleEdit(cat.nav_id, editValue)}>
                                            حفظ
                                        </button>
                                    ) : (
                                        <button
                                            className="btn btn-warning btn-sm me-2 mx-2"
                                            onClick={() => {
                                                setEditId(cat.nav_id);
                                                setEditValue(cat.nav_link);
                                            }}>
                                            <FaEdit />
                                        </button>
                                    )}
                                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat.nav_id)}>
                                        <FaTrashAlt />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan="3">لا توجد أقسام حالياً</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
