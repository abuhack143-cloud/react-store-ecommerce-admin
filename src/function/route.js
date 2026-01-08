// RoutePage.jsx
import { Routes, Route } from "react-router-dom";
import { Navbar } from "../page/navbar/navbar";
import { Dashboard } from "../page/home/dashboard";
import { Orders } from "../page/order/orders";
import { AddProduct } from "../page/products/addProducts";
import { Categories } from "../page/products/category";
import { Products } from "../page/products/products";
import { EditProduct } from "../page/products/editProducts";
import { Users } from "../page/user/user";
import { StorePolicy } from "../page/rule/StorePolicy";
import { StoreSettings } from "../page/setting/StoreSettings";
import { PaymentMethods } from "../page/payment/PaymentMethods";
import { DeliverySettings } from "../page/delivery/DeliverySettings";
import { AdminGuard } from "../AdminGuard";
import { AdminLogin } from "../login";
import { CreateCoupon } from "../page/coupon/CreateCoupon";
import { BlankPage } from "../page/BlankPage";
import { AddOrder } from "../page/order/AddOrder";


<Route path="add-order" element={<AddOrder />} />

export function RoutePage() {
  return (
    <Routes>

      <Route path="" element={<BlankPage />} />

      {/* صفحة تسجيل الدخول */}
      <Route path="admin-login-$2y$10$VXzSxLHaZqjw37k" element={<AdminLogin />} />

      {/* صفحات لوحة التحكم داخل الحماية */}
      <Route
        path=""
        element={
          <AdminGuard>
            <Navbar />
          </AdminGuard>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="orders" element={<Orders />} />
        <Route path="add-order" element={<AddOrder />} />
        <Route path="addProducts" element={<AddProduct />} />
        <Route path="Categories" element={<Categories />} />
        <Route path="Products" element={<Products />} />
        <Route path="edit-product/:id" element={<EditProduct />} />
        <Route path="users" element={<Users />} />
        <Route path="StorePolicy" element={<StorePolicy />} />
        <Route path="settings" element={<StoreSettings />} />
        <Route path="Payment" element={<PaymentMethods />} />
        <Route path="Delivery" element={<DeliverySettings />} />
        <Route path="coupons" element={<CreateCoupon />} />
      </Route>
    </Routes>
  );
}
