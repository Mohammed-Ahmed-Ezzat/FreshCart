import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import Loader from '../components/Loader';

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBrands() {
      setLoading(true);
      try {
        const { data } = await api.get('/brands');
        setBrands(data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchBrands();
  }, []);

  if (loading) return <Loader text="Loading brands..." />;

  return (
    <div>
      <div className="page-banner-purple py-4 mb-5">
        <div className="container">
          <div className="small opacity-75 mb-2">
            <Link to="/" className="text-white">Home</Link> / Brands
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="bg-white bg-opacity-25 rounded-3 p-3">
              <i className="fa-solid fa-tags fs-4"></i>
            </div>
            <div>
              <h2 className="fw-bold mb-1">Top Brands</h2>
              <p className="mb-0 opacity-90 small">Shop from your favorite brands</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3">
          {brands.map((brand) => (
            <div key={brand._id} className="col">
              <Link
                to={`/brands/${brand._id}`}
                className="brand-card d-block p-3 text-center h-100"
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="img-fluid mb-2"
                  style={{ height: '100px', objectFit: 'contain' }}
                />
                <h6 className="fw-semibold small mb-0 text-dark">{brand.name}</h6>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
