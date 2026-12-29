import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/api';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';

export default function BrandDetails() {
  const { id } = useParams();
  const [brand, setBrand] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBrandData() {
      setLoading(true);
      try {
        const brandRes = await api.get(`/brands/${id}`);
        const prodRes = await api.get('/products', { params: { brand: id } });
        setBrand(brandRes.data.data);
        setProducts(prodRes.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchBrandData();
  }, [id]);

  if (loading) return <Loader text="Loading brand details..." />;

  if (!brand) {
    return (
      <div className="container py-5 text-center">
        <h4>Brand not found</h4>
        <Link to="/brands" className="btn btn-main mt-3">
          Back to Brands
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-banner-purple py-4 mb-5">
        <div className="container">
          <div className="small opacity-75 mb-2">
            <Link to="/" className="text-white">Home</Link> /{' '}
            <Link to="/brands" className="text-white">Brands</Link> / {brand.name}
          </div>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <img
              src={brand.image}
              alt={brand.name}
              className="bg-white p-2 rounded-3"
              style={{ width: '96px', height: '72px', objectFit: 'contain' }}
            />
            <div>
              <h2 className="fw-bold mb-1">{brand.name}</h2>
              <p className="mb-0 opacity-90 small">
                {products.length} products from {brand.name}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        {products.length === 0 ? (
          <div className="alert alert-light border text-center py-4">
            No products currently listed for this brand.
          </div>
        ) : (
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-2 g-sm-3">
            {products.map((product) => (
              <div key={product._id} className="col">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
