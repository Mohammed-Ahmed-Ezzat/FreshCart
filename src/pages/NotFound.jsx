import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="container py-5 text-center">
      <div className="py-4">
        <div
          className="bg-main-light text-main rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{ width: '90px', height: '90px' }}
        >
          <i className="fa-solid fa-cart-shopping fs-1"></i>
        </div>

        <h1 className="display-2 fw-bold text-main mb-2">404</h1>
        <h3 className="fw-bold mb-2">Oops! Nothing Here</h3>
        <p className="text-muted mb-4">
          The page you are looking for might have been removed or is temporarily unavailable.
        </p>

        <div className="d-flex justify-content-center gap-3 mb-5">
          <Link to="/" className="btn btn-main px-4">
            <i className="fa-solid fa-house me-2"></i>
            Go to Homepage
          </Link>
          <button onClick={() => navigate(-1)} className="btn btn-outline-secondary px-4">
            &larr; Go Back
          </button>
        </div>

        <div className="bg-light rounded-4 p-4 mx-auto" style={{ maxWidth: '720px' }}>
          <div className="small text-muted fw-bold text-uppercase mb-3">
            Popular Destinations
          </div>
          <div className="row g-3">
            <div className="col-6 col-md-3">
              <Link to="/products" className="d-block bg-white border rounded-3 p-3 text-dark">
                <i className="fa-solid fa-bag-shopping text-main d-block mb-1"></i>
                <span className="small fw-semibold">All Products</span>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/categories" className="d-block bg-white border rounded-3 p-3 text-dark">
                <i className="fa-solid fa-layer-group text-main d-block mb-1"></i>
                <span className="small fw-semibold">Categories</span>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/brands" className="d-block bg-white border rounded-3 p-3 text-dark">
                <i className="fa-solid fa-tags text-main d-block mb-1"></i>
                <span className="small fw-semibold">Brands</span>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/cart" className="d-block bg-white border rounded-3 p-3 text-dark">
                <i className="fa-solid fa-cart-shopping text-main d-block mb-1"></i>
                <span className="small fw-semibold">Shopping Cart</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
