import { useContext } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { CartContext } from '../context/CartContext';

export default function Cart() {
  const {
    cartItems,
    cartCount,
    totalPrice,
    cartLoading,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  if (cartLoading) return <Loader text="Loading your cart..." />;

  return (
    <div>
      {cartItems.length === 0 ? (
        <div className="container py-5 my-4 text-center">
          <div
            className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
            style={{ width: '96px', height: '96px' }}
          >
            <i className="fa-solid fa-box-open fs-1 text-secondary"></i>
          </div>
          <h2 className="fw-bold mb-2">Your cart is empty</h2>
          <p className="text-muted mb-4">
            Looks like you haven&apos;t added anything to your cart yet.
            <br />
            Start exploring our products!
          </p>
          <Link to="/" className="btn btn-main rounded-3 px-4 py-2 fw-semibold shadow-sm">
            Start Shopping <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>
      ) : (
        <div className="container py-5">
          <div className="small text-muted mb-3">
            <Link to="/" className="text-muted">Home</Link> /{' '}
            <span className="text-dark fw-medium">Shopping Cart</span>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <div>
              <h2 className="fw-bold mb-1">Shopping Cart</h2>
              <p className="text-muted small mb-0">
                You have <span className="text-main fw-semibold">{cartCount}</span> items in your cart
              </p>
            </div>
            <button onClick={clearCart} className="btn btn-outline-danger btn-sm">
              <i className="fa-solid fa-trash me-1"></i>
              Clear Cart
            </button>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="card border shadow-sm rounded-4 p-3 p-md-4">
                {cartItems.map((item, idx) => {
                  const prod = item.product;
                  const prodId = prod._id || prod.id;

                  return (
                    <div
                      key={item._id}
                      className={`row align-items-center py-3 g-3 ${
                        idx !== cartItems.length - 1 ? 'border-bottom' : ''
                      }`}
                    >
                      <div className="col-3 col-md-2">
                        <Link to={`/products/${prodId}`}>
                          <img
                            src={prod.imageCover}
                            alt={prod.title}
                            className="w-100 rounded border p-1 bg-white"
                            style={{ height: '90px', objectFit: 'contain' }}
                          />
                        </Link>
                      </div>

                      <div className="col-9 col-md-6">
                        <span className="small text-muted d-block">{prod.category?.name}</span>
                        <Link to={`/products/${prodId}`} className="text-dark">
                          <h6 className="fw-bold mb-1">{prod.title}</h6>
                        </Link>
                        <p className="text-main fw-semibold small mb-2">{item.price} EGP each</p>
                        <button
                          onClick={() => removeFromCart(prodId)}
                          className="btn btn-sm btn-outline-danger py-0 px-2"
                        >
                          <i className="fa-regular fa-trash-can me-1"></i>
                          Remove
                        </button>
                      </div>

                      <div className="col-6 col-md-2 d-flex align-items-center gap-2">
                        <button
                          onClick={() =>
                            item.count > 1
                              ? updateCartQuantity(prodId, item.count - 1)
                              : removeFromCart(prodId)
                          }
                          className="btn btn-outline-secondary btn-sm px-2"
                        >
                          -
                        </button>
                        <span className="fw-bold px-1">{item.count}</span>
                        <button
                          onClick={() => updateCartQuantity(prodId, item.count + 1)}
                          className="btn btn-outline-secondary btn-sm px-2"
                        >
                          +
                        </button>
                      </div>

                      <div className="col-6 col-md-2 text-end fw-bold">
                        {item.price * item.count} EGP
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border shadow-sm rounded-4 p-4">
                <h5 className="fw-bold mb-3">Order Summary</h5>
                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-muted">Items ({cartCount})</span>
                  <span>{totalPrice} EGP</span>
                </div>
                <div className="d-flex justify-content-between small mb-3">
                  <span className="text-muted">Shipping</span>
                  <span className="text-main fw-semibold">
                    {totalPrice >= 500 ? 'Free' : 'Calculated at checkout'}
                  </span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                  <span>Total</span>
                  <span className="text-main">{totalPrice} EGP</span>
                </div>

                <Link to="/checkout" className="btn btn-main w-100 py-2 fw-semibold mb-2">
                  Proceed to Checkout <i className="fa-solid fa-arrow-right ms-1"></i>
                </Link>
                <Link to="/products" className="btn btn-outline-secondary w-100 py-2">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
