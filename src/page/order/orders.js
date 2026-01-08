// التعديلات المضافة تشمل تلوين الحالات حسب الحالة المحددة
import React, { useEffect, useState } from "react";
import { authFetch, imageServer, server } from "../../api/database";
import { LoadingOverlay } from "../../api/loading";
import { Modal } from "react-bootstrap";
import { FaCheck, FaClipboardCheck, FaClipboardList, FaMoneyBillWave, FaRegClock, FaShoppingCart, FaTimes, FaTruck } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { NavLink } from "react-router-dom";

export function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    authFetch(`${server}/orders/orders.php`)
      .then(res => res.json())
      .then(data => {
        setOrders(data.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("فشل في جلب الطلبات:", err);
        setLoading(false);
      });
  }, []);

  const handleOpenModal = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const updateStatus = (order_id, newStatus) => {
    authFetch(`${server}/orders/updateStatus.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_id, status: newStatus })
    })
      .then(res => res.json())
      .then(result => {
        if (result.status === "success") {
          setOrders(prev =>
            prev.map(order =>
              order.order_id === order_id
                ? { ...order, order_status: newStatus }
                : order
            )
          );
          if (selectedOrder?.order_id === order_id) {
            setSelectedOrder(prev => ({ ...prev, order_status: newStatus }));
          }
        }
      })
      .catch(err => {
        console.error("فشل:", err);
      });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 0:
        return <span className="badge bg-warning text-dark">بانتظار المعالجة</span>;
      case 1:
        return <span className="badge bg-primary">تم القبول</span>;
      case 2:
        return <span className="badge bg-info text-dark">جاري التوصيل</span>;
      case 3:
        return <span className="badge bg-success">تم التوصيل</span>;
      case 9:
        return <span className="badge bg-danger">فشل التوصيل</span>;
      default:
        return <span className="badge bg-secondary">غير معروف</span>;
    }
  };

  const filteredOrders = filterStatus === "all"
    ? orders
    : orders.filter(o => o.order_status === filterStatus);

  if (loading) return <LoadingOverlay />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <FaClipboardList className="me-2" />
          جميع الطلبات
        </h4>

        <NavLink to="/add-order" className="btn btn-outline-primary d-flex align-items-center">
          <FaClipboardCheck className="me-2" />
          إضافة طلبية
        </NavLink>
      </div>

      <div className="dropdown mb-4">
        <button className="btn btn-outline-dark dropdown-toggle" type="button" data-bs-toggle="dropdown">
          {filterStatus === "all" ? "عرض الكل" :
            filterStatus === 0 ? "الجديدة" :
              filterStatus === 1 ? "تم القبول" :
                filterStatus === 2 ? "جاري التوصيل" :
                  filterStatus === 3 ? "تم التوصيل" : "فشل التوصيل"}
        </button>
        <ul className="dropdown-menu">
          <li><button className="dropdown-item" onClick={() => setFilterStatus("all")}>عرض الكل</button></li>
          <li><button className="dropdown-item" onClick={() => setFilterStatus(0)}>الجديدة</button></li>
          <li><button className="dropdown-item" onClick={() => setFilterStatus(1)}>تم القبول</button></li>
          <li><button className="dropdown-item" onClick={() => setFilterStatus(2)}>جاري التوصيل</button></li>
          <li><button className="dropdown-item" onClick={() => setFilterStatus(3)}>تم التوصيل</button></li>
          <li><button className="dropdown-item" onClick={() => setFilterStatus(9)}>فشل التوصيل</button></li>
        </ul>
      </div>

      <div className="d-lg-none">
        {filteredOrders.map(order => (
          <div key={order.order_id} className="card mb-3 shadow-sm">
            <div className="card-body">
              <h6 className="card-title">#{order.order_number} - {order.order_FirstName} {order.order_LastName}</h6>
              <p><FiPhone /> {order.order_phone}</p>
              <p><FaMoneyBillWave /> {order.order_price} د.ل</p>
              <p><FaRegClock /> {order.created_at}</p>
              <p>{getStatusBadge(order.order_status)}</p>

              <div className="d-flex gap-2 flex-wrap mb-2">
                {order.order_status === 0 && <button className="btn btn-sm btn-outline-primary" onClick={() => updateStatus(order.order_id, 1)}><FaCheck /> قبول</button>}
                {order.order_status === 1 && <button className="btn btn-sm btn-outline-info" onClick={() => updateStatus(order.order_id, 2)}><FaTruck /> بدء التوصيل</button>}
                {order.order_status === 2 && (
                  <>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => updateStatus(order.order_id, 9)}><FaTimes /> فشل</button>
                    <button className="btn btn-sm btn-outline-success" onClick={() => updateStatus(order.order_id, 3)}><FaCheck /> تم التوصيل</button>
                  </>
                )}
              </div>

              <button className="btn btn-sm btn-outline-secondary w-100 mt-2" onClick={() => handleOpenModal(order)}>
                <FaClipboardList className="me-2" />عرض التفاصيل
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="table-responsive d-none d-lg-block">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>رقم</th>
              <th>الاسم</th>
              <th>الهاتف</th>
              <th>السعر</th>
              <th>الحالة</th>
              <th>تاريخ الطلب</th>
              <th>الإجراء</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.order_id}>
                <td>#{order.order_number}</td>
                <td>{order.order_FirstName} {order.order_LastName}</td>
                <td>{order.order_phone}</td>
                <td>{order.order_price} د.ل</td>
                <td>{getStatusBadge(order.order_status)}</td>
                <td>{order.created_at}</td>
                <td>
                  <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => handleOpenModal(order)}>📋 التفاصيل</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal show={showModal} onHide={handleCloseModal} centered size="lg">
        <Modal.Header className="d-flex justify-content-between align-items-center">
          <Modal.Title className="ms-auto">تفاصيل الطلب #{selectedOrder?.order_number}</Modal.Title>
          <button type="button" className="btn-close ms-2" aria-label="Close" onClick={handleCloseModal}></button>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <div>
              <p><strong>الاسم:</strong> {selectedOrder.order_FirstName} {selectedOrder.order_LastName}</p>
              <p><strong>الهاتف:</strong> {selectedOrder.order_phone}</p>
              <p><strong>الهاتف 2:</strong> {selectedOrder.order_phone2}</p>
              <p><strong>الإيميل:</strong> {selectedOrder.order_email}</p>
              <p><strong>المدينة:</strong> {selectedOrder.city_name}</p>
              <p><strong>الشارع:</strong> {selectedOrder.street_name}</p>
              <p><strong>العنوان:</strong> {selectedOrder.order_address}</p>
              <p><strong>الموقع:</strong> <a href={selectedOrder.order_location} target="_blank" rel="noopener noreferrer">رابط</a></p>
              <p><strong>الملاحظة:</strong> {selectedOrder.note}</p>
              <p><strong>طريقة الدفع:</strong> {selectedOrder.order_paymentType}</p>
              <p><strong>الدفع:</strong> {selectedOrder.payment_name === "" ? selectedOrder.order_payment : selectedOrder.payment_name}</p>
              <p><strong>الحالة:</strong> {getStatusBadge(selectedOrder.order_status)}</p>
              <p><strong>تاريخ:</strong> {selectedOrder.created_at}</p>
              <hr />
              <h6>المنتجات:</h6>
              {selectedOrder.items?.map((item, i) => (
                <div key={i} className="d-flex justify-content-between border-top py-2">
                  <div>
                    <FaShoppingCart className="me-1" /> {item.item_name} - {item.quantity} × {item.item_price} د.ل = {parseFloat(item.quantity * item.item_price)} د.ل
                  </div>
                  <img src={`${imageServer}/${item.item_image}`} width="50" alt={item.item_name} />
                </div>
              ))}
              <hr />
              <div className="d-flex gap-2 flex-wrap mt-3">
                {selectedOrder.order_status === 0 && (
                  <button className="btn btn-outline-primary btn-sm" onClick={() => updateStatus(selectedOrder.order_id, 1)}><FaCheck /> قبول</button>
                )}
                {selectedOrder.order_status === 1 && (
                  <button className="btn btn-outline-info btn-sm" onClick={() => updateStatus(selectedOrder.order_id, 2)}><FaTruck /> بدء التوصيل</button>
                )}
                {selectedOrder.order_status === 2 && (
                  <>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => updateStatus(selectedOrder.order_id, 9)}><FaTimes /> فشل</button>
                    <button className="btn btn-outline-success btn-sm" onClick={() => updateStatus(selectedOrder.order_id, 3)}><FaCheck /> تم التوصيل</button>
                  </>
                )}
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
