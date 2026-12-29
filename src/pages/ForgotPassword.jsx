import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSendCode(e) {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgotPasswords', { email });
      toast.success(data.message || 'Reset code sent to your email');
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send reset code');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyCode(e) {
    e.preventDefault();
    setError('');

    if (!resetCode.trim()) {
      setError('Please enter the reset code');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/verifyResetCode', {
        resetCode: resetCode.trim(),
      });
      if (data.status === 'Success') {
        toast.success('Code verified!');
        setStep(3);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired reset code');
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    setError('');

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await api.put('/auth/resetPassword', {
        email,
        newPassword,
      });
      toast.success('Password reset successfully! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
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
              style={{ width: '80px', height: '80px' }}
            >
              <i className="fa-solid fa-lock fs-2"></i>
            </div>
            <h3 className="fw-bold mb-2">Reset Your Password</h3>
            <p className="text-muted small mb-4">
              Follow the 3 quick steps to recover access to your FreshCart account safely.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                Email Verification
              </span>
              <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                6-Digit Code
              </span>
              <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                Instant Access
              </span>
            </div>
          </div>
        </div>

        <div className="col-md-8 col-lg-5">
          <div className="card border shadow-sm rounded-4 p-4 p-md-5">
            <div className="d-flex justify-content-between align-items-center mb-4 px-2">
              {[
                { num: 1, icon: 'fa-envelope', label: 'Email' },
                { num: 2, icon: 'fa-key', label: 'Code' },
                { num: 3, icon: 'fa-lock', label: 'Password' },
              ].map((s) => (
                <div key={s.num} className="text-center">
                  <div
                    className={`rounded-circle d-inline-flex align-items-center justify-content-center mb-1 ${
                      step >= s.num ? 'bg-main text-white' : 'bg-light text-muted border'
                    }`}
                    style={{ width: '40px', height: '40px' }}
                  >
                    <i className={`fa-solid ${s.icon} small`}></i>
                  </div>
                  <div className="small text-muted">{s.label}</div>
                </div>
              ))}
            </div>

            <h4 className="fw-bold mb-1">
              {step === 1 && 'Forgot Password?'}
              {step === 2 && 'Verify Reset Code'}
              {step === 3 && 'Create New Password'}
            </h4>
            <p className="text-muted small mb-3">
              {step === 1 && 'Enter your email address to receive a verification code.'}
              {step === 2 && 'Enter the reset code sent to your email.'}
              {step === 3 && 'Choose a strong new password for your account.'}
            </p>

            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            {step === 1 && (
              <form onSubmit={handleSendCode}>
                <div className="mb-3">
                  <label htmlFor="resetEmail" className="form-label small fw-semibold">
                    Email Address
                  </label>
                  <input
                    id="resetEmail"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>
                <button disabled={loading} className="btn btn-main w-100 py-2 fw-semibold">
                  {loading ? 'Sending...' : 'Send Reset Code'}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleVerifyCode}>
                <div className="mb-3">
                  <label htmlFor="resetCode" className="form-label small fw-semibold">
                    Verification Code
                  </label>
                  <input
                    id="resetCode"
                    name="resetCode"
                    type="text"
                    className="form-control"
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                  />
                </div>
                <button disabled={loading} className="btn btn-main w-100 py-2 fw-semibold">
                  {loading ? 'Verifying...' : 'Verify Code'}
                </button>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleResetPassword}>
                <div className="mb-3">
                  <label htmlFor="confirmResetEmail" className="form-label small fw-semibold">
                    Email
                  </label>
                  <input
                    id="confirmResetEmail"
                    name="email"
                    type="email"
                    className="form-control"
                    value={email}
                    disabled
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="newPassword" className="form-label small fw-semibold">
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    autoComplete="new-password"
                    className="form-control"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                  />
                </div>
                <button disabled={loading} className="btn btn-main w-100 py-2 fw-semibold">
                  {loading ? 'Updating...' : 'Reset Password'}
                </button>
              </form>
            )}

            <div className="text-center mt-4">
              <Link to="/login" className="small text-main fw-semibold">
                &larr; Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
