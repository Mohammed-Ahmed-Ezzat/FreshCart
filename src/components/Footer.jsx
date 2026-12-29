import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Footer() {
  const { userToken } = useContext(AuthContext);

  return (
    <div className="mt-5">
      <section className="bg-main-light py-4 border-top">
        <div className="container">
          <div className="row g-3 text-center text-md-start">
            <div className="col-6 col-lg-3 d-flex align-items-center justify-content-center justify-content-lg-start gap-2">
              <span className="bg-white text-main rounded-3 p-2 border">
                <i className="fa-solid fa-truck"></i>
              </span>
              <div>
                <div className="fw-semibold small">Free Shipping</div>
                <div className="text-muted" style={{ fontSize: '12px' }}>Orders over 500 EGP</div>
              </div>
            </div>

            <div className="col-6 col-lg-3 d-flex align-items-center justify-content-center justify-content-lg-start gap-2">
              <span className="bg-white text-main rounded-3 p-2 border">
                <i className="fa-solid fa-rotate-left"></i>
              </span>
              <div>
                <div className="fw-semibold small">Easy Returns</div>
                <div className="text-muted" style={{ fontSize: '12px' }}>14-day return policy</div>
              </div>
            </div>

            <div className="col-6 col-lg-3 d-flex align-items-center justify-content-center justify-content-lg-start gap-2">
              <span className="bg-white text-main rounded-3 p-2 border">
                <i className="fa-solid fa-shield-halved"></i>
              </span>
              <div>
                <div className="fw-semibold small">Secure Payment</div>
                <div className="text-muted" style={{ fontSize: '12px' }}>100% protected</div>
              </div>
            </div>

            <div className="col-6 col-lg-3 d-flex align-items-center justify-content-center justify-content-lg-start gap-2">
              <span className="bg-white text-main rounded-3 p-2 border">
                <i className="fa-solid fa-headset"></i>
              </span>
              <div>
                <div className="fw-semibold small">24/7 Support</div>
                <div className="text-muted" style={{ fontSize: '12px' }}>Always here to help</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer pt-5 pb-4">
      <div className="container">
        <div className="row g-4 pb-4">
          <div className="col-lg-4">
            <div className="bg-white d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 mb-3">
              <i className="fa-solid fa-cart-shopping text-main fs-5"></i>
              <span className="fw-bold text-dark fs-5">FreshCart</span>
            </div>

            <p className="small text-secondary mb-3" style={{ maxWidth: '300px' }}>
              FreshCart is your one-stop destination for quality groceries, fashion, electronics, and daily essentials delivered to your door.
            </p>

            <div className="d-flex flex-column gap-2 small mb-3">
              <div>
                <a href="tel:01125296350" className="text-secondary">
                  <i className="fa-solid fa-phone text-main me-2"></i>
                  01125296350
                </a>
              </div>
              <div>
                <a href="mailto:mohammedahmedezzat.2004@gmail.com" className="text-secondary">
                  <i className="fa-regular fa-envelope text-main me-2"></i>
                  mohammedahmedezzat.2004@gmail.com
                </a>
              </div>
              <div>
                <i className="fa-solid fa-location-dot text-main me-2"></i>
                Sohag, Egypt
              </div>
            </div>

            <div className="d-flex gap-2">
              <a href="#facebook" className="footer-social-btn" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#twitter" className="footer-social-btn" aria-label="Twitter">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#instagram" className="footer-social-btn" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#youtube" className="footer-social-btn" aria-label="YouTube">
                <i className="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="text-white fw-semibold mb-3">Shop</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/brands">Brands</Link></li>
              <li><Link to="/products?sort=-sold">Best Sellers</Link></li>
              <li><Link to="/products?sort=-ratingsAverage">Top Rated</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="text-white fw-semibold mb-3">Account</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/profile">My Account</Link></li>
              <li><Link to="/allorders">Order History</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              {!userToken && (
                <>
                  <li><Link to="/login">Sign In</Link></li>
                  <li><Link to="/register">Create Account</Link></li>
                </>
              )}
              {userToken && (
                <li><Link to="/change-password">Change Password</Link></li>
              )}
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="text-white fw-semibold mb-3">Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/profile">Help Center</Link></li>
              <li><Link to="/checkout">Shipping Info</Link></li>
              <li><Link to="/allorders">Track Order</Link></li>
              <li><Link to="/forgot-password">Reset Password</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="text-white fw-semibold mb-3">Legal</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary opacity-25" />

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pt-2 small text-secondary">
          <div>&copy; 2026 FreshCart. All rights reserved.</div>
          <div className="d-flex align-items-center gap-3">
            <span><i className="fa-brands fa-cc-visa me-1 fs-5"></i> Visa</span>
            <span><i className="fa-brands fa-cc-mastercard me-1 fs-5"></i> Mastercard</span>
            <span><i className="fa-brands fa-cc-paypal me-1 fs-5"></i> PayPal</span>
          </div>
        </div>
      </div>
      </footer>
    </div>
  );
}
