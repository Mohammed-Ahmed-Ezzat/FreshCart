import { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

export default function Navbar() {
  const { userToken, userData, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const { wishlistIds } = useContext(WishlistContext);
  const [searchText, setSearchText] = useState('');
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadNavCategories() {
      try {
        const { data } = await api.get('/categories?limit=6');
        setCategories(data.data || []);
      } catch (err) {
        // ignore
      }
    }
    loadNavCategories();
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (searchText.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
    } else {
      navigate('/products');
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <>
      <div className="top-bar py-2 d-none d-lg-block">
        <div className="container d-flex justify-content-between align-items-center text-muted">
          <div className="d-flex align-items-center gap-4">
            <span>
              <i className="fa-solid fa-truck text-main me-1"></i>
              Free Shipping on Orders 500 EGP
            </span>
            <span>
              <i className="fa-solid fa-gift text-main me-1"></i>
              New Arrivals Daily
            </span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <a href="tel:01125296350" className="text-muted">
              <i className="fa-solid fa-phone me-1"></i>
              01125296350
            </a>
            <a href="mailto:mohammedahmedezzat.2004@gmail.com" className="text-muted">
              <i className="fa-regular fa-envelope me-1"></i>
              mohammedahmedezzat.2004@gmail.com
            </a>
            <span className="text-secondary">|</span>
            {userToken ? (
              <Link to="/profile" className="text-main fw-semibold">
                <i className="fa-regular fa-user me-1"></i>
                {userData?.name ? userData.name.split(' ')[0] : 'My Account'}
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-muted">
                  <i className="fa-regular fa-user me-1"></i>
                  Sign In
                </Link>
                <Link to="/register" className="text-muted">
                  <i className="fa-solid fa-user-plus me-1"></i>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg bg-white py-2 border-bottom sticky-top shadow-sm">
        <div className="container gap-2 gap-lg-3">
          <Link className="navbar-brand fw-bold d-flex align-items-center gap-2 fs-4 mb-0" to="/">
            <i className="fa-solid fa-cart-shopping text-main"></i>
            <span>FreshCart</span>
          </Link>

          <div className="d-flex align-items-center gap-3 ms-auto d-lg-none">
            <Link to="/wishlist" className="position-relative text-dark fs-5" title="Wishlist">
              <i className="fa-regular fa-heart"></i>
              {wishlistIds.length > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '10px' }}
                >
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="position-relative text-dark fs-5 me-1" title="Cart">
              <i className="fa-solid fa-cart-shopping"></i>
              {cartCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-main"
                  style={{ fontSize: '10px' }}
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <form onSubmit={handleSearch} className="search-pill my-2 my-lg-0 mx-lg-3">
              <input
                id="navbarSearch"
                name="search"
                type="text"
                className="form-control"
                placeholder="Search for products, brands and more..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <button type="submit" className="search-pill-btn" aria-label="Search">
                <i className="fa-solid fa-magnifying-glass small"></i>
              </button>
            </form>

            <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1 flex-lg-nowrap text-nowrap">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/products">
                  Shop
                </NavLink>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Categories
                </a>
                <ul className="dropdown-menu shadow-sm border-0">
                  <li>
                    <Link className="dropdown-item fw-semibold text-main" to="/categories">
                      All Categories
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  {categories.map((cat) => (
                    <li key={cat._id}>
                      <Link className="dropdown-item" to={`/categories/${cat._id}`}>
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/brands">
                  Brands
                </NavLink>
              </li>

              {userToken && (
                <li className="nav-item">
                  <NavLink className="nav-link" to="/allorders">
                    Orders
                  </NavLink>
                </li>
              )}
            </ul>

            <div className="d-flex flex-wrap flex-lg-nowrap align-items-center justify-content-between justify-content-lg-end gap-2 gap-xl-3 mt-2 mt-lg-0 text-nowrap">
              <Link
                to="/profile"
                className="d-none d-xl-flex align-items-center gap-2 text-dark"
                title="Account & Help"
              >
                <span className="bg-main-light text-main rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                  <i className="fa-solid fa-headset"></i>
                </span>
                <div style={{ lineHeight: 1.15 }}>
                  <div className="text-muted" style={{ fontSize: '11px' }}>Support</div>
                  <div className="fw-semibold" style={{ fontSize: '12px' }}>24/7 Help</div>
                </div>
              </Link>

              <Link
                to="/wishlist"
                className="position-relative text-dark fs-5 d-none d-lg-inline-block"
                title="Wishlist"
              >
                <i className="fa-regular fa-heart"></i>
                {wishlistIds.length > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: '10px' }}
                  >
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="position-relative text-dark fs-5 me-1 d-none d-lg-inline-block"
                title="Cart"
              >
                <i className="fa-solid fa-cart-shopping"></i>
                {cartCount > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-main"
                    style={{ fontSize: '10px' }}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>

              {userToken ? (
                <div className="d-flex align-items-center gap-2">
                  <Link to="/profile" className="btn btn-outline-success btn-sm rounded-pill px-3">
                    <i className="fa-regular fa-user me-1"></i>
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline-danger btn-sm rounded-pill px-3"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link to="/login" className="btn btn-main rounded-pill px-3 py-2 btn-sm fw-semibold">
                  <i className="fa-regular fa-user me-2"></i>
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
