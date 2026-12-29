import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function Profile() {
  const { userData, saveUserSession, userToken } = useContext(AuthContext);

  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [passLoading, setPassLoading] = useState(false);

  const [name, setName] = useState(userData?.name || '');
  const [email, setEmail] = useState(userData?.email || '');
  const [phone, setPhone] = useState('');
  const [infoLoading, setInfoLoading] = useState(false);

  const [addresses, setAddresses] = useState([]);
  const [addressForm, setAddressForm] = useState({
    name: '',
    details: '',
    phone: '',
    city: '',
  });
  const [addrLoading, setAddrLoading] = useState(false);

  async function fetchAddresses() {
    try {
      const { data } = await api.get('/addresses');
      setAddresses(data.data || []);
    } catch (err) {
      // ignore if empty
    }
  }

  useEffect(() => {
    fetchAddresses();
  }, []);

  async function handleChangePassword(e) {
    e.preventDefault();
    if (!currentPassword || password.length < 6 || password !== rePassword) {
      toast.error('Check your passwords (min 6 chars and must match)');
      return;
    }

    setPassLoading(true);
    try {
      const { data } = await api.put('/users/changeMyPassword', {
        currentPassword,
        password,
        rePassword,
      });
      if (data.token) {
        saveUserSession(data.token, data.user || userData);
      }
      toast.success('Password updated successfully');
      setCurrentPassword('');
      setPassword('');
      setRePassword('');
    } catch (err) {
      toast.error(err.response?.data?.errors?.msg || err.response?.data?.message || 'Failed to change password');
    } finally {
      setPassLoading(false);
    }
  }

  async function handleUpdateInfo(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error('Name and email are required');
      return;
    }

    const body = { name, email };
    if (phone.trim()) {
      body.phone = phone.trim();
    }

    setInfoLoading(true);
    try {
      const { data } = await api.put('/users/updateMe/', body);
      if (data.user) {
        saveUserSession(userToken, data.user);
      }
      toast.success('Profile info updated');
    } catch (err) {
      toast.error(err.response?.data?.errors?.msg || err.response?.data?.message || 'Could not update profile');
    } finally {
      setInfoLoading(false);
    }
  }

  async function handleAddAddress(e) {
    e.preventDefault();
    if (!addressForm.name || !addressForm.details || !addressForm.phone || !addressForm.city) {
      toast.error('Please fill all address fields');
      return;
    }

    setAddrLoading(true);
    try {
      const { data } = await api.post('/addresses', addressForm);
      setAddresses(data.data || []);
      setAddressForm({ name: '', details: '', phone: '', city: '' });
      toast.success('Address added');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add address');
    } finally {
      setAddrLoading(false);
    }
  }

  async function handleDeleteAddress(addressId) {
    try {
      const { data } = await api.delete(`/addresses/${addressId}`);
      setAddresses(data.data || []);
      toast.success('Address removed');
    } catch (err) {
      toast.error('Could not remove address');
    }
  }

  return (
    <div>
      <div className="page-banner-green py-4 mb-5">
        <div className="container">
          <div className="small opacity-75 mb-2">
            <Link to="/" className="text-white">Home</Link> / My Account
          </div>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-white bg-opacity-25 rounded-3 p-3">
                <i className="fa-regular fa-user fs-4"></i>
              </div>
              <div>
                <h2 className="fw-bold mb-1">{userData?.name || 'My Account'}</h2>
                <p className="mb-0 opacity-90 small">
                  Manage your password, profile info, and saved delivery addresses
                </p>
              </div>
            </div>
            <Link to="/allorders" className="btn btn-light text-main fw-semibold btn-sm px-3">
              <i className="fa-solid fa-receipt me-1"></i> View Order History
            </Link>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card border shadow-sm rounded-4 p-4 h-100">
              <h5 className="fw-bold mb-3">
                <i className="fa-solid fa-key text-main me-2"></i>
                Change Password
              </h5>
              <form onSubmit={handleChangePassword}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Current Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={rePassword}
                    onChange={(e) => setRePassword(e.target.value)}
                  />
                </div>
                <button disabled={passLoading} className="btn btn-main">
                  {passLoading ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card border shadow-sm rounded-4 p-4 h-100">
              <h5 className="fw-bold mb-3">
                <i className="fa-regular fa-id-card text-main me-2"></i>
                Update Profile Data
              </h5>
              <form onSubmit={handleUpdateInfo}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Phone (optional)</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01125296350"
                  />
                </div>
                <button disabled={infoLoading} className="btn btn-main">
                  {infoLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-12">
            <div className="card border shadow-sm rounded-4 p-4">
              <h5 className="fw-bold mb-3">
                <i className="fa-solid fa-location-dot text-main me-2"></i>
                My Saved Addresses
              </h5>

              <div className="row g-4">
                <div className="col-lg-5">
                  <form onSubmit={handleAddAddress}>
                    <div className="mb-2">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Label (e.g. Home, Work)"
                        value={addressForm.name}
                        onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Address details"
                        value={addressForm.details}
                        onChange={(e) => setAddressForm({ ...addressForm, details: e.target.value })}
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="Phone"
                        value={addressForm.phone}
                        onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="City"
                        value={addressForm.city}
                        onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                      />
                    </div>
                    <button disabled={addrLoading} className="btn btn-outline-success w-100">
                      {addrLoading ? 'Adding...' : '+ Add Address'}
                    </button>
                  </form>
                </div>

                <div className="col-lg-7">
                  {addresses.length === 0 ? (
                    <p className="text-muted">No saved addresses yet.</p>
                  ) : (
                    <div className="row g-3">
                      {addresses.map((addr) => (
                        <div key={addr._id} className="col-md-6">
                          <div className="border rounded-3 p-3 d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="fw-bold mb-1">{addr.name}</h6>
                              <p className="mb-1 small text-muted">{addr.details}</p>
                              <p className="mb-0 small text-muted">
                                {addr.city} - {addr.phone}
                              </p>
                            </div>
                            <button
                              onClick={() => handleDeleteAddress(addr._id)}
                              className="btn btn-sm btn-outline-danger"
                              title="Delete address"
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
