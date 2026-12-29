import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/api';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';

export default function CategoryDetails() {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [selectedSub, setSelectedSub] = useState('');
  const [subDetails, setSubDetails] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategoryData() {
      setLoading(true);
      try {
        const catRes = await api.get(`/categories/${id}`);
        const subRes = await api.get(`/categories/${id}/subcategories`);
        const prodRes = await api.get('/products', { params: { 'category[in]': id } });
        setCategory(catRes.data.data);
        setSubcategories(subRes.data.data || []);
        setProducts(prodRes.data.data || []);
        setSelectedSub('');
        setSubDetails(null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCategoryData();
  }, [id]);

  async function handleSelectSubcategory(subId) {
    if (selectedSub === subId) {
      setSelectedSub('');
      setSubDetails(null);
      return;
    }

    setSelectedSub(subId);
    try {
      const { data } = await api.get(`/subcategories/${subId}`);
      setSubDetails(data.data);
    } catch (err) {
      setSubDetails(null);
    }
  }

  const filteredProducts = selectedSub
    ? products.filter((p) => p.subcategory?.some((s) => s._id === selectedSub))
    : products;

  if (loading) return <Loader text="Loading category..." />;

  if (!category) {
    return (
      <div className="container py-5 text-center">
        <h4>Category not found</h4>
        <Link to="/categories" className="btn btn-main mt-3">
          Back to Categories
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-banner-green py-4 mb-5">
        <div className="container">
          <div className="small opacity-75 mb-2">
            <Link to="/" className="text-white">Home</Link> /{' '}
            <Link to="/categories" className="text-white">Categories</Link> / {category.name}
          </div>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <img
              src={category.image}
              alt={category.name}
              className="rounded-3 bg-white p-1"
              style={{ width: '76px', height: '76px', objectFit: 'cover' }}
            />
            <div>
              <h2 className="fw-bold mb-1">{category.name}</h2>
              <p className="mb-0 opacity-90 small">
                Choose a subcategory to browse products &bull; {products.length} Products
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        {subcategories.length > 0 && (
          <div className="mb-5">
            <h5 className="fw-bold mb-3">
              {subcategories.length} Subcategories in {category.name}
            </h5>
            <div className="row row-cols-2 row-cols-md-4 g-3">
              {subcategories.map((sub) => (
                <div key={sub._id} className="col">
                  <button
                    type="button"
                    onClick={() => handleSelectSubcategory(sub._id)}
                    className={`w-100 text-start p-3 rounded-3 border bg-white ${
                      selectedSub === sub._id ? 'border-success border-2 bg-main-light' : ''
                    }`}
                  >
                    <div className="fw-semibold text-dark">{sub.name}</div>
                    <small className="text-main">
                      {selectedSub === sub._id ? 'Showing selected' : 'Filter products →'}
                    </small>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">
            {subDetails ? `${subDetails.name} Products` : 'Products'} ({filteredProducts.length})
          </h5>
          {selectedSub && (
            <button onClick={() => handleSelectSubcategory(selectedSub)} className="btn btn-sm btn-outline-success">
              Show All in {category.name}
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="alert alert-light border text-center py-4">
            No products found in this subcategory.
          </div>
        ) : (
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-2 g-sm-3">
            {filteredProducts.map((product) => (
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
