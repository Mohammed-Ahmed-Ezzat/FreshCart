import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';
import { CartContext } from '../context/CartContext';

export default function Checkout() {
  const { cartId, totalPrice, cartItems, resetLocalCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [details, setDetails] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadAddresses() {
      try {
        const { data } = await api.get('/addresses');
        setSavedAddresses(data.data || []);
      } catch (err) {
        // ignore if none
      }
    }
    loadAddresses();
  }, []);

  function fillFromAddress(addr) {
    setDetails(addr.details || '');
    setPhone(addr.phone || '');
    setCity(addr.city || '');
  }

  async function handleCheckout(e) {
    e.preventDefault();

    if (!cartId) {
      toast.error('Your cart is empty');
      return;
    }

    if (!details.trim() || !phone.trim() || !city.trim()) {
      toast.error('Please fill in all shipping address fields');
      return;
    }

    const shippingAddress = { details, phone, city };
    setLoading(true);

    try {
      if (paymentMethod === 'cash') {
        const { data } = await api.post(`/orders/${cartId}`, { shippingAddress });
        if (data.status === 'success') {
          toast.success('Order placed successfully!');
          resetLocalCart();
          navigate('/allorders');
        }
      } else {
        const returnUrl = `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
        const { data } = await api.post(
          `/orders/checkout-session/${cartId}?url=${returnUrl}`,
          { shippingAddress }
        );
        if (data.status === 'success' && data.session?.url) {
          window.location.href = data.session.url;
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!cartId && cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h4>Your cart is empty</h4>
        <p className="text-muted">Add items to your cart before checking out.</p>
        <Link to="/products" className="btn btn-main">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="small text-muted mb-3">
        <Link to="/" className="text-muted">Home</Link> /{' '}
        <Link to="/cart" className="text-muted">Cart</Link> /{' '}
        <span className="text-dark fw-medium">Checkout</span>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border shadow-sm rounded-4 p-4">
            <h3 className="fw-bold mb-3">Shipping &amp; Payment</h3>

            {savedAddresses.length > 0 && (
              <div className="mb-3">
                <p className="small fw-semibold text-muted mb-2">
                  Quick fill from saved addresses:
                </p>
                <div className="d-flex flex-wrap gap-2">
                  {savedAddresses.map((addr) => (
                    <button
                      type="button"
                      key={addr._id}
                      onClick={() => fillFromAddress(addr)}
                      className="btn btn-sm btn-outline-success rounded-pill"
                    >
                      <i className="fa-solid fa-location-dot me-1"></i>
                      {addr.name} ({addr.city})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleCheckout}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Address Details</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Street, building, apartment..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="01125296350"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label small fw-semibold">City</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Sohag, Cairo, Alexandria..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <h6 className="fw-bold mb-2">Payment Method</h6>
              <div className="d-flex flex-column gap-2 mb-4">
                <label className="border rounded-3 p-3 d-flex align-items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={() => setPaymentMethod('cash')}
                  />
                  <div>
                    <strong>Cash on Delivery</strong>
                    <div className="small text-muted">Pay when your order arrives</div>
                  </div>
                </label>

                <label className="border rounded-3 p-3 d-flex align-items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={() => setPaymentMethod('online')}
                  />
                  <div>
                    <strong>Online Payment (Card)</strong>
                    <div className="small text-muted">Pay securely via Stripe checkout</div>
                  </div>
                </label>
              </div>

              <button disabled={loading} className="btn btn-main w-100 py-2 fw-semibold">
                {loading
                  ? 'Processing...'
                  : paymentMethod === 'cash'
                  ? 'Place Cash Order'
                  : 'Pay Online Now'}
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border shadow-sm rounded-4 bg-light p-4">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            <div className="d-flex flex-column gap-2 mb-3">
              {cartItems.map((item) => (
                <div key={item._id} className="d-flex justify-content-between small">
                  <span>
                    {item.product?.title?.split(' ').slice(0, 3).join(' ')} x {item.count}
                  </span>
                  <span className="fw-semibold">{item.price * item.count} EGP</span>
                </div>
              ))}
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span className="text-main">{totalPrice} EGP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
