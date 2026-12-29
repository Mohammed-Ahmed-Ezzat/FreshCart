import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const { saveUserSession } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/signin', { email, password });
      if (data.message === 'success') {
        saveUserSession(data.token, data.user);
        toast.success('Welcome back!');
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-5">
      <div className="row g-4 align-items-center justify-content-center">
        <div className="col-lg-5 d-none d-lg-block">
          <div className="bg-main-light border rounded-4 p-5 text-center">
            <div
              className="bg-main text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
              style={{ width: '84px', height: '84px' }}
            >
              <i className="fa-solid fa-cart-shopping fs-2"></i>
            </div>

            <h3 className="fw-bold mb-2">
              <span className="text-main">Fresh</span>Cart
            </h3>
            <p className="text-muted mb-4">
              Your One-Stop Shop for Fresh Products &amp; Everyday Deals
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-2">
              <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                <i className="fa-solid fa-truck text-main me-1"></i> Free Delivery
              </span>
              <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                <i className="fa-solid fa-shield-halved text-main me-1"></i> Secure Payment
              </span>
              <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                <i className="fa-solid fa-headset text-main me-1"></i> 24/7 Support
              </span>
            </div>
          </div>
        </div>

        <div className="col-md-8 col-lg-5">
          <div className="card border shadow-sm rounded-4 p-4 p-md-5">
            <h3 className="fw-bold mb-1">Welcome Back!</h3>
            <p className="text-muted small mb-4">
              Sign in to continue shopping with FreshCart
            </p>

            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label small fw-semibold">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label htmlFor="password" className="form-label small fw-semibold mb-0">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-main small fw-medium">
                    Forgot Password?
                  </Link>
                </div>
                <div className="input-group">
                  <input
                    id="password"
                    name="password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPass(!showPass)}
                    tabIndex={-1}
                  >
                    <i className={`fa-regular ${showPass ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              <div className="form-check mb-3">
                <input className="form-check-input" type="checkbox" id="keepSignedIn" />
                <label className="form-check-label small text-muted" htmlFor="keepSignedIn">
                  Keep me signed in
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-main w-100 py-2 fw-semibold"
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <p className="text-center text-muted mt-4 mb-3 small">
              New to FreshCart?{' '}
              <Link to="/register" className="text-main fw-semibold">
                Create an account
              </Link>
            </p>

            <div className="d-flex justify-content-center gap-3 pt-3 border-top text-muted" style={{ fontSize: '11px' }}>
              <span><i className="fa-solid fa-lock text-main me-1"></i>SSL Secured</span>
              <span><i className="fa-solid fa-users text-main me-1"></i>50K+ Users</span>
              <span><i className="fa-solid fa-star rating-color me-1"></i>4.9 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
