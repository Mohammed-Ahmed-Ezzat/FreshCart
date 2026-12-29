import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function Register() {
  const { saveUserSession } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rePassword: '',
    phone: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function getPasswordStrength() {
    const pass = formData.password;
    if (!pass) return { label: '', percent: 0, color: 'bg-secondary' };
    if (pass.length < 6) return { label: 'Weak', percent: 33, color: 'bg-danger' };
    if (pass.length < 10 || !/[A-Z]/.test(pass) || !/[0-9]/.test(pass)) {
      return { label: 'Medium', percent: 66, color: 'bg-warning' };
    }
    return { label: 'Strong', percent: 100, color: 'bg-success' };
  }

  function validateForm() {
    const newErrors = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.rePassword !== formData.password) {
      newErrors.rePassword = 'Passwords do not match';
    }

    if (!/^01[0125][0-9]{8}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid Egyptian phone number (e.g. 01125296350)';
    }

    if (!agreeTerms) {
      newErrors.terms = 'Please accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) return;

    setLoading(true);
    try {
      const { data } = await api.post('/auth/signup', formData);
      if (data.message === 'success') {
        saveUserSession(data.token, data.user);
        toast.success('Account created successfully!');
        navigate('/');
      }
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  const strength = getPasswordStrength();

  return (
    <div className="container py-5">
      <div className="row g-4 align-items-center justify-content-center">
        <div className="col-lg-5 d-none d-lg-block">
          <h2 className="fw-bold mb-2">
            Welcome to <span className="text-main">FreshCart</span>
          </h2>
          <p className="text-muted mb-4">
            Create your account and enjoy fast delivery, member deals, and easy order tracking.
          </p>

          <div className="d-flex flex-column gap-3 mb-4">
            <div className="d-flex align-items-center gap-3">
              <span className="bg-main-light text-main rounded-circle p-3">
                <i className="fa-solid fa-star"></i>
              </span>
              <div>
                <h6 className="fw-bold mb-0">Premium Quality</h6>
                <small className="text-muted">Hand-picked top brands and products</small>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <span className="bg-main-light text-main rounded-circle p-3">
                <i className="fa-solid fa-truck-fast"></i>
              </span>
              <div>
                <h6 className="fw-bold mb-0">Fast Delivery</h6>
                <small className="text-muted">Free shipping on orders over 500 EGP</small>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <span className="bg-main-light text-main rounded-circle p-3">
                <i className="fa-solid fa-shield-halved"></i>
              </span>
              <div>
                <h6 className="fw-bold mb-0">Secure Shopping</h6>
                <small className="text-muted">Cash on delivery or secure online checkout</small>
              </div>
            </div>
          </div>

          <div className="bg-light border rounded-4 p-4">
            <div className="mb-2">
              <i className="fa-solid fa-star rating-color"></i>
              <i className="fa-solid fa-star rating-color"></i>
              <i className="fa-solid fa-star rating-color"></i>
              <i className="fa-solid fa-star rating-color"></i>
              <i className="fa-solid fa-star rating-color"></i>
            </div>
            <p className="small text-muted mb-2">
              &ldquo;FreshCart made online shopping super easy and fast. My orders always arrive on time!&rdquo;
            </p>
            <strong className="small">Nourhan Ahmed</strong>
          </div>
        </div>

        <div className="col-md-8 col-lg-6">
          <div className="card border shadow-sm rounded-4 p-4 p-md-5">
            <h3 className="fw-bold mb-1">Create Account</h3>
            <p className="text-muted small mb-4">Join FreshCart today for free</p>

            {apiError && <div className="alert alert-danger py-2 small">{apiError}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label small fw-semibold">Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
                {errors.name && <small className="text-danger">{errors.name}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label small fw-semibold">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
                {errors.email && <small className="text-danger">{errors.email}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label small fw-semibold">Password *</label>
                <div className="input-group">
                  <input
                    id="password"
                    name="password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="new-password"
                    className="form-control"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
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

                {formData.password && (
                  <div className="mt-2">
                    <div className="progress" style={{ height: '5px' }}>
                      <div
                        className={`progress-bar ${strength.color}`}
                        style={{ width: `${strength.percent}%` }}
                      ></div>
                    </div>
                    <small className="text-muted">Strength: {strength.label}</small>
                  </div>
                )}
                {errors.password && <small className="text-danger d-block">{errors.password}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="rePassword" className="form-label small fw-semibold">Confirm Password *</label>
                <input
                  id="rePassword"
                  name="rePassword"
                  type="password"
                  autoComplete="new-password"
                  className="form-control"
                  value={formData.rePassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                />
                {errors.rePassword && <small className="text-danger">{errors.rePassword}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="phone" className="form-label small fw-semibold">Phone Number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01125296350"
                />
                {errors.phone && <small className="text-danger">{errors.phone}</small>}
              </div>

              <div className="form-check mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="termsCheck"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />
                <label className="form-check-label small text-muted" htmlFor="termsCheck">
                  I agree to the Terms of Service and Privacy Policy
                </label>
                {errors.terms && <small className="text-danger d-block">{errors.terms}</small>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-main w-100 py-2 fw-semibold"
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Creating Account...
                  </>
                ) : (
                  'Create My Account'
                )}
              </button>
            </form>

            <p className="text-center text-muted mt-3 mb-0 small">
              Already have an account?{' '}
              <Link to="/login" className="text-main fw-semibold">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
