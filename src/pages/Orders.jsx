import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import Loader from '../components/Loader';
import { AuthContext } from '../context/AuthContext';

export default function Orders() {
  const { userId } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      try {
        let currentUserId = userId;
        if (!currentUserId) {
          const verifyRes = await api.get('/auth/verifyToken');
          currentUserId = verifyRes.data.decoded?.id;
        }

        if (currentUserId) {
          const { data } = await api.get(`/orders/user/${currentUserId}`);
          setOrders(Array.isArray(data) ? [...data].reverse() : []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [userId]);

  if (loading) return <Loader text="Loading your orders..." />;

  return (
    <div>
      <div className="page-banner-green py-4 mb-5">
        <div className="container">
          <div className="small opacity-75 mb-2">
            <Link to="/" className="text-white">Home</Link> / Order History
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="bg-white bg-opacity-25 rounded-3 p-3">
              <i className="fa-solid fa-receipt fs-4"></i>
            </div>
            <div>
              <h2 className="fw-bold mb-1">My Orders</h2>
              <p className="mb-0 opacity-90 small">
                Track your purchases and view past order details
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        {orders.length === 0 ? (
          <div className="bg-light border rounded-4 p-5 text-center">
            <i className="fa-solid fa-box-open fs-1 text-secondary mb-3"></i>
            <h5 className="fw-bold">No orders yet</h5>
            <p className="text-muted small mb-3">
              Once you place an order, you can track its details here.
            </p>
            <Link to="/products" className="btn btn-main px-4">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="d-flex flex-column gap-4">
            {orders.map((order) => (
              <div key={order._id} className="card border shadow-sm rounded-4 p-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-3 mb-3">
                  <div>
                    <span className="fw-bold text-dark">Order #{order.id || order._id}</span>
                    <div className="small text-muted">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="d-flex flex-wrap gap-2 align-items-center">
                    <span className="badge bg-dark text-uppercase">
                      {order.paymentMethodType}
                    </span>
                    <span
                      className={`badge ${order.isPaid ? 'bg-success' : 'bg-warning text-dark'}`}
                    >
                      {order.isPaid ? 'Paid' : 'Not Paid'}
                    </span>
                    <span
                      className={`badge ${order.isDelivered ? 'bg-success' : 'bg-info text-dark'}`}
                    >
                      {order.isDelivered ? 'Delivered' : 'Processing'}
                    </span>
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  {order.cartItems?.map((item) => (
                    <div key={item._id} className="col-md-6 col-lg-4">
                      <div className="border rounded-3 p-2 d-flex align-items-center gap-3">
                        <img
                          src={item.product?.imageCover}
                          alt={item.product?.title}
                          className="rounded"
                          style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                        />
                        <div className="small">
                          <div className="fw-semibold">
                            {item.product?.title?.split(' ').slice(0, 3).join(' ')}
                          </div>
                          <div className="text-muted">
                            Qty: {item.count} &times; {item.price} EGP
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex flex-wrap justify-content-between align-items-center pt-2 border-top small">
                  <div className="text-muted">
                    <i className="fa-solid fa-location-dot text-main me-1"></i>
                    Shipping to: {order.shippingAddress?.city} - {order.shippingAddress?.details} (
                    {order.shippingAddress?.phone})
                  </div>
                  <div className="fs-6 fw-bold text-main">
                    Total: {order.totalOrderPrice} EGP
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
