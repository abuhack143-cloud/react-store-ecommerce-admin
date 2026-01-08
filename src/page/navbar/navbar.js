import { Outlet, NavLink } from "react-router-dom";
import { FaSignOutAlt, FaBars } from "react-icons/fa";
import { FiFileText } from "react-icons/fi";
import { server, imageServer, authFetch } from "../../api/database";
import { useContext, useEffect, useState } from "react";
import { BiHomeAlt2 } from "react-icons/bi";
import { BsInboxes } from "react-icons/bs";
import { LuShoppingBag, LuTags } from "react-icons/lu";
import { TbUsersGroup } from "react-icons/tb";
import { TiCogOutline } from "react-icons/ti";
import { RiBankCardLine, RiTruckLine } from "react-icons/ri";
import { AdminContext } from "../../context/adminContext";
import { LoadingOverlay } from "../../api/loading";


export function Navbar() {
  const [logo, setLogo] = useState();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    authFetch(`${server}/logo/logo.php`)
      .then((res) => res.json())
      .then((data) => {
        const siteData = data.data[0];
        document.title = siteData.e_name;
        const favicon = document.querySelector("link[rel~='icon']");
        if (favicon) favicon.href = `${imageServer}${siteData.e_logo}`;
        setLogo(siteData);
      });
  }, []);




  const { setAdminState } = useContext(AdminContext);

  const logout = () => {
    setLoading(true)
    localStorage.removeItem("admin_data");
    localStorage.removeItem("admin_token");
    setAdminState(null)
  };


  if (loading) return <LoadingOverlay />;

  return (
    <div className="d-flex flex-column flex-md-row" style={{ minHeight: "100vh" }}>
      {/* Sidebar for desktop & toggled in mobile */}

      <aside
        className={`bg-white border-end p-3  z-3 ${sidebarOpen ? "d-block position-fixed top-0 bottom-0 end-0" : "d-none"
          } d-md-block`}
        style={{ width: "250px" }}

      >
        <div className="fs-4 fw-bold mb-4 d-flex justify-content-between"><div> لوحة التحكم </div>
          <div className="d-lg-none d-md-none">
            <button type="button" className="btn-close fs-6" onClick={() => setSidebarOpen(false)} ></button>
          </div>
        </div>
        <nav className="nav flex-column">
          <NavLink to="/dashboard" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <BiHomeAlt2 className="me-2" /> الرئيسية
          </NavLink>
          <NavLink to="/orders" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <BsInboxes className="me-2" /> الطلبات
          </NavLink>




          <p className="d-inline-flex gap-1">
            <a className="btn border-0 dropdown-toggle" data-bs-toggle="collapse" href="#multiCollapseExample1" role="button" aria-expanded="false" aria-controls="multiCollapseExample1">
              <LuShoppingBag className="me-2" /> المنتجات
            </a>

          </p>
          <div className="row">
            <div className="col">
              <div className="collapse multi-collapse" id="multiCollapseExample1">
                <div className="">
                  <ul className="list-group-numbered ح-2" >
                    <NavLink to="/addProducts" className="nav-link text-dark" onClick={() => setSidebarOpen(false)}>
                      <li className="mb-2"><button className="dropdown-item">اضافة منتج جديد</button></li>
                    </NavLink>
                    <NavLink to="/products?category=الكل" className="nav-link text-dark" onClick={() => setSidebarOpen(false)}>
                      <li className="mb-2"><button className="dropdown-item">المنتجات</button></li>
                    </NavLink>
                    <NavLink to="/Categories" className="nav-link text-dark" onClick={() => setSidebarOpen(false)}>
                      <li className="mb-2"><button className="dropdown-item" >اضافة قسم جديد</button></li>
                    </NavLink>
                  </ul>
                </div>
              </div>
            </div>

          </div>





          <NavLink to="/users" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <TbUsersGroup className="me-2" /> المستخدمين
          </NavLink>
          <NavLink to="/storePolicy" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <FiFileText className="me-2" /> سياسات المتجر
          </NavLink>

          <NavLink to="/payment" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <RiBankCardLine className="me-2" /> طرق الدفع
          </NavLink>

          <NavLink to="/Delivery" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <RiTruckLine className="me-2" /> سعر التوصيل
          </NavLink>

          <NavLink to="/coupons" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <LuTags className="me-2" /> الكوبونات
          </NavLink>


          <NavLink to="/settings" className="nav-link text-dark mb-2" onClick={() => setSidebarOpen(false)}>
            <TiCogOutline className="me-2" /> الإعدادات
          </NavLink>

          <NavLink to="/admin-login-$2y$10$VXzSxLHaZqjw37kTBWU53uFjwGO26dH8XGxhtAGvmTymBf9Q.ZS6q" className="nav-link text-danger mt-3" onClick={logout}>
            <FaSignOutAlt className="me-2" /> تسجيل الخروج
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-grow-1 ms-md-0" style={{ marginLeft: "0", marginTop: "60px" }}>
        {/* Top Navbar */}
        <nav className="navbar navbar-light bg-white border-bottom px-3 py-3 position-absolute top-0 start-0 end-0 z-2 d-flex justify-content-between align-items-center">
          {/* Toggle sidebar on mobile */}
          <button className="btn d-md-none" onClick={() => setSidebarOpen((prev) => !prev)}>
            <FaBars />
          </button>
          <span className="navbar-brand mb-0 h5 d-flex align-items-center mx-auto">
            {logo && (
              <img
                src={imageServer + logo.e_logo}
                style={{ width: "40px", height: "40px" }}
                alt="store"
              />
            )}
          </span>
          <div className="d-md-none" /> {/* فراغ لتعادل الأزرار من اليسار */}
        </nav>

        {/* Page Content */}
        <div className="p-3" onClick={() => setSidebarOpen(false)}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
