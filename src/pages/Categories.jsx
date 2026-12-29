import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import Loader from '../components/Loader';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      setLoading(true);
      try {
        const { data } = await api.get('/categories');
        setCategories(data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  if (loading) return <Loader text="Loading categories..." />;

  return (
    <div>
      <div className="page-banner-green py-4 mb-5">
        <div className="container">
          <div className="small opacity-75 mb-2">
            <Link to="/" className="text-white">Home</Link> / Categories
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="bg-white bg-opacity-25 rounded-3 p-3">
              <i className="fa-solid fa-layer-group fs-4"></i>
            </div>
            <div>
              <h2 className="fw-bold mb-1">All Categories</h2>
              <p className="mb-0 opacity-90 small">
                Browse categories and discover subcategories
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-4">
          {categories.map((cat) => (
            <div key={cat._id} className="col">
              <Link
                to={`/categories/${cat._id}`}
                className="category-card d-block overflow-hidden h-100 text-center"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-100"
                  style={{ height: '210px', objectFit: 'cover' }}
                />
                <div className="p-3">
                  <h6 className="fw-bold text-dark mb-1">{cat.name}</h6>
                  <span className="text-main small fw-medium">
                    View Subcategories &rarr;
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
