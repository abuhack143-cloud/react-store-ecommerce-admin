import React, { createContext, useState } from 'react';


// إنشاء السياق
export const ModalContext = createContext();



export function ModalDetail({ children }) {
    const [modal, setModal] = useState(false);
    const [data, setData] = useState([]);
    const [selectedId, setSelectedId] = useState();

    const openModal = (item) => {

        // reset old data
        setModal(false);        // ⛔️ أغلق القديم
        setData(null);          // 🧹 امسح البيانات القديمة
        setSelectedId(null);    // امسح المعرف


        setTimeout(() => {
            setData(item);               // بيانات المنتج الأساسي
            setSelectedId(item.item_id); // ID للإرسال في POST
            setModal(true);              // ✅ فتح المودال
        }, 50);

    }
    const closeModal = () => {
        setModal(false)
    }



    return (
        <ModalContext.Provider value={{ modal, openModal, closeModal, data, selectedId }}>
            {children}
        </ModalContext.Provider>
    );
}