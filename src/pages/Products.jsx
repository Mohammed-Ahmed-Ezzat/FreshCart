import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api/api';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || '');

  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
    setSelectedCategory(searchParams.get('category') || '');
    setSelectedBrand(searchParams.get('brand') || '');
    setSortBy(searchParams.get('sort') || '');
  }, [searchParams]);

  useEffect(() => {
    async function loadFilters() {
      try {
        const catRes = await api.get('/categories');
        const brandRes = await api.get('/brands');
        setCategories(catRes.data.data || []);
        setBrands(brandRes.data.data || []);
      } catch (err) {
        console.error(err);
      }
    }
    loadFilters();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const params = {
          page,
          limit: 40,
        };
        if (sortBy) params.sort = sortBy;
        if (selectedCategory) params['category[in]'] = selectedCategory;
        if (selectedBrand) params.brand = selectedBrand;

        const subParam = searchParams.get('subcategory');
        if (subParam) params['subcategory[in]'] = subParam;

        const { data } = await api.get('/products', { params });
        setProducts(data.data || []);
        setTotalPages(data.metadata?.numberOfPages || 1);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [page, sortBy, selectedCategory, selectedBrand, searchParams]);

  const displayedProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleResetFilters() {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSortBy('');
    setPage(1);
    setSearchParams({});
  }

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div>
      <div className="page-banner-green py-4 mb-4">
        <div className="container">
          <div className="small opacity-75 mb-2">
            <Link to="/" className="text-white">Home</Link> / All Products
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="bg-white bg-opacity-25 rounded-3 p-3">
              <i className="fa-solid fa-box-open fs-4"></i>
            </div>
            <div>
              <h2 className="fw-bold mb-1">All Products</h2>
              <p className="mb-0 opacity-90 small">
                Explore our complete product collection
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row g-2 mb-4 bg-light p-3 rounded-3 border">
          <div className="col-md-3">
            <input
              id="productsSearch"
              name="search"
              type="search"
              className="form-control"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              id="categoryFilter"
              name="category"
              className="form-select"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <select
              id="brandFilter"
              name="brand"
              className="form-select"
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand._id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <select
              id="sortFilter"
              name="sort"
              className="form-select"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Sort: Default</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="-ratingsAverage">Top Rated</option>
              <option value="-sold">Best Selling</option>
            </select>
          </div>

          <div className="col-md-2">
            <button onClick={handleResetFilters} className="btn btn-outline-secondary w-100">
              Reset
            </button>
          </div>
        </div>

        <p className="text-muted small mb-3">
          Showing {displayedProducts.length} products
        </p>

        {loading ? (
          <Loader text="Loading products..." />
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-5 text-muted bg-light rounded-3">
            <h5>No products found</h5>
            <p className="small mb-3">Try changing your filters or search keyword.</p>
            <button onClick={handleResetFilters} className="btn btn-main btn-sm">
              Show All Products
            </button>
          </div>
        ) : (
          <>
            <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-2 g-sm-3">
              {displayedProducts.map((product) => (
                <div key={product._id} className="col">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="mt-4 d-flex justify-content-center">
                <ul className="pagination">
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPage(page - 1)}>
                      Previous
                    </button>
                  </li>
                  {pages.map((num) => (
                    <li key={num} className={`page-item ${page === num ? 'active' : ''}`}>
                      <button
                        className="page-link"
                        style={
                          page === num
                            ? { backgroundColor: '#16a34a', borderColor: '#16a34a' }
                            : {}
                        }
                        onClick={() => setPage(num)}
                      >
                        {num}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPage(page + 1)}>
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}
