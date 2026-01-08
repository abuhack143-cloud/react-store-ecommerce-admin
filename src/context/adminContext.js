import { createContext, useContext, useState, useEffect } from "react";

export const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [admin, setAdminState] = useState(null);

  // قراءة البيانات من localStorage عند التحميل الأول
  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin_data");
    if (storedAdmin) {
      setAdminState(JSON.parse(storedAdmin));
    }
  }, []);

  // حفظ البيانات تلقائياً في localStorage عند التغيير
  const setAdmin = (adminData) => {
    setAdminState(adminData);
    localStorage.setItem("admin_data", JSON.stringify(adminData));
  };

  return (
    <AdminContext.Provider value={{ admin, setAdmin, setAdminState }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
