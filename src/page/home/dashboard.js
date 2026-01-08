import { useEffect, useState } from "react";
import { authFetch, server } from "../../api/database";
import { LoadingOverlay } from "../../api/loading";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import {
  FaBox,
  FaShoppingCart,
  FaUsers,
  FaMoneyBillWave,
  FaClock,
  FaChartBar,
  FaStar
} from "react-icons/fa";

export function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [topProducts, setTopProducts] = useState([]);
  const [topRated, setTopRated] = useState([]);

  useEffect(() => {
    Promise.all([
      authFetch(`${server}/dashboard/dashboard.php`).then(res => res.json()),
      authFetch(`${server}/dashboard/recentOrders.php`).then(res => res.json()),
      authFetch(`${server}/dashboard/topSellingProducts.php`).then(res => res.json()),
      authFetch(`${server}/dashboard/topRatedProducts.php`).then(res => res.json())
    ])
      .then(([statsRes, ordersRes, topProductsRes, topRatedRes]) => {
        setStats(statsRes.data);
        setRecentOrders(ordersRes.data || []);
        setTopProducts(topProductsRes.data || []);
        setTopRated(topRatedRes.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("❌ فشل في جلب البيانات:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingOverlay />;

  return (
    <div className="container py-4">
      {/* البطاقات الأربعة */}
      <div className="row g-4">
        {[
          { label: "الطلبات", value: stats.orders, color: "text-primary", icon: <FaShoppingCart className="text-primary" /> },
          { label: "المنتجات", value: stats.products, color: "text-success", icon: <FaBox className="text-success" /> },
          { label: "المستخدمين", value: stats.users, color: "text-warning", icon: <FaUsers className="text-warning" /> },
          { label: "إجمالي المبيعات", value: `${stats.total_sales} د.ل`, color: "text-danger", icon: <FaMoneyBillWave className="text-danger" /> },
        ].map((stat, index) => (
          <div className="col-12 col-sm-6 col-md-3" key={index}>
            <div className="card text-center border-0 shadow-sm rounded-4 p-3">
              <h6 className="fs-6 d-flex justify-content-center align-items-center gap-2">
                {stat.icon} {stat.label}
              </h6>
              <p className={`fs-4 fw-bold ${stat.color}`}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* الطلبات والرسم البياني */}
      <div className="row mt-5 g-4">
        {/* آخر الطلبات */}
        <div className="col-12 col-lg-7">
          <h6 className="mb-3 d-flex align-items-center gap-2">
            <FaClock className="text-info" /> آخر الطلبات
          </h6>
          <div className="table-responsive">
            <table className="table table-striped table-hover table-sm">
              <thead className="small">
                <tr>
                  <th>رقم</th>
                  <th>الاسم</th>
                  <th>الإيميل</th>
                  <th>السعر</th>
                  <th>الحالة</th>
                  <th>التاريخ</th>
                </tr>
              </thead>
              <tbody className="small">
                {recentOrders.map((order) => (
                  <tr key={order.order_id}>
                    <td>#{order.order_number}</td>
                    <td>{order.order_FirstName} {order.order_LastName}</td>
                    <td className="text-truncate" style={{ maxWidth: 100 }}>{order.order_email}</td>
                    <td>{order.order_price} د.ل</td>
                    <td>
                      {order.order_status === 0 ? (
                        <span className="badge bg-warning">قيد المعالجة</span>
                      ) : (
                        <span className="badge bg-success">تم</span>
                      )}
                    </td>
                    <td>{order.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* الرسم البياني */}
        <div className="col-12 col-lg-5">
          <h6 className="mb-3 d-flex align-items-center gap-2">
            <FaChartBar className="text-primary" /> المبيعات حسب الطلب
          </h6>
          <div className="bg-white border rounded-4 shadow-sm p-3">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProducts}>
                <XAxis
                  dataKey="item_name"
                  tick={{ fontSize: 10 }}
                  angle={-45}
                  textAnchor="start"
                  interval={0}
                  height={80}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="total_sold"
                  name={"عدد القطع مبيعا"}
                  fill="#4e73df"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* المنتجات الأعلى تقييماً */}
      <div className="col-12 mt-5">
        <h6 className="mb-3 d-flex align-items-center gap-2">
          <FaStar className="text-warning" /> المنتجات الأعلى تقييماً
        </h6>
        <div className="table-responsive">
          <table className="table table-bordered table-hover table-sm">
            <thead className="small">
              <tr>
                <th>#</th>
                <th>اسم المنتج</th>
                <th>متوسط التقييم</th>
                <th>عدد المقيمين</th>
              </tr>
            </thead>
            <tbody className="small">
              {topRated.map((item, i) => (
                <tr key={item.item_id}>
                  <td>{i + 1}</td>
                  <td>{item.item_name}</td>
                  <td>{item.avg_rating} <FaStar className="text-warning" /></td>
                  <td>{item.rating_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
