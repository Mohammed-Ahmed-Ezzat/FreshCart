import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userToken, userId } = useContext(AuthContext);
  const { addToCart, updateCartQuantity } = useContext(CartContext);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState('');
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  async function fetchProduct() {
    setLoading(true);
    try {
      const { data } = await api.get(`/products/${id}`);
      const item = data.data;
      setProduct(item);
      setSelectedImage(item.imageCover);
      setQty(1);

      if (item.category?._id) {
        const relRes = await api.get('/products', {
          params: { 'category[in]': item.category._id, limit: 6 },
        });
        setRelatedProducts(
          (relRes.data.data || []).filter((p) => p._id !== item._id).slice(0, 5)
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchReviews() {
    try {
      const { data } = await api.get(`/products/${id}/reviews`);
      setReviews(data.data || []);
    } catch (err) {
      setReviews([]);
    }
  }

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  async function handleAddCart() {
    setAdding(true);
    const ok = await addToCart(product._id);
    if (ok && qty > 1) {
      await updateCartQuantity(product._id, qty);
    }
    setAdding(false);
  }

  async function handleBuyNow() {
    setAdding(true);
    const ok = await addToCart(product._id);
    if (ok && qty > 1) {
      await updateCartQuantity(product._id, qty);
    }
    setAdding(false);
    if (ok) {
      navigate('/checkout');
    }
  }

  function handleShare() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Product link copied!');
    }
  }

  async function handleAddReview(e) {
    e.preventDefault();
    if (!reviewText.trim()) {
      toast.error('Please write a review comment');
      return;
    }

    setReviewLoading(true);
    try {
      if (editingReviewId) {
        await api.put(`/reviews/${editingReviewId}`, {
          review: reviewText,
          rating: Number(rating),
        });
        toast.success('Review updated!');
        setEditingReviewId(null);
      } else {
        await api.post(`/products/${id}/reviews`, {
          review: reviewText,
          rating: Number(rating),
        });
        toast.success('Review added!');
      }
      setReviewText('');
      setRating(5);
      fetchReviews();
    } catch (err) {
      toast.error(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Could not save review');
    } finally {
      setReviewLoading(false);
    }
  }

  function startEditReview(rev) {
    setEditingReviewId(rev._id);
    setReviewText(rev.review);
    setRating(rev.rating);
  }

  function cancelEditReview() {
    setEditingReviewId(null);
    setReviewText('');
    setRating(5);
  }

  async function handleDeleteReview(reviewId) {
    try {
      await api.delete(`/reviews/${reviewId}`);
      toast.success('Review deleted');
      fetchReviews();
    } catch (err) {
      toast.error('Could not delete review');
    }
  }

  if (loading) return <Loader text="Loading product details..." />;

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h4>Product not found</h4>
        <Link to="/products" className="btn btn-main mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  const allImages = product.images?.length ? product.images : [product.imageCover];
  const liked = isInWishlist(product._id);
  const hasDiscount =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const unitPrice = hasDiscount ? product.priceAfterDiscount : product.price;
  const savePercent = hasDiscount
    ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
    : 0;

  return (
    <div className="container py-4">
      <nav className="small text-muted mb-3">
        <Link to="/" className="text-muted">Home</Link> /{' '}
        {product.category && (
          <>
            <Link to={`/categories/${product.category._id}`} className="text-muted">
              {product.category.name}
            </Link>{' '}
            /{' '}
          </>
        )}
        <span className="text-dark fw-medium">{product.title}</span>
      </nav>

      <div className="card border shadow-sm rounded-4 p-3 p-md-4 mb-4">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <div className="border rounded-3 p-3 mb-3 text-center bg-white">
              <img
                src={selectedImage || product.imageCover}
                alt={product.title}
                className="img-fluid"
                style={{ maxHeight: '380px', objectFit: 'contain' }}
              />
            </div>

            <div className="d-flex gap-2 flex-wrap">
              {allImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`thumb-${idx}`}
                  onClick={() => setSelectedImage(img)}
                  className={`rounded-3 border cursor-pointer p-1 ${
                    selectedImage === img ? 'border-success border-2' : ''
                  }`}
                  style={{ width: '68px', height: '68px', objectFit: 'contain' }}
                />
              ))}
            </div>
          </div>

          <div className="col-lg-7">
            <div className="d-flex flex-wrap gap-2 mb-2">
              {product.category && (
                <Link
                  to={`/categories/${product.category._id}`}
                  className="badge bg-main-light text-main rounded-pill px-3 py-2"
                >
                  {product.category.name}
                </Link>
              )}
              {product.brand && (
                <Link
                  to={`/brands/${product.brand._id}`}
                  className="badge bg-light text-dark border rounded-pill px-3 py-2"
                >
                  {product.brand.name}
                </Link>
              )}
            </div>

            <h2 className="fw-bold mb-2">{product.title}</h2>

            <div className="d-flex align-items-center gap-2 mb-3">
              <div>
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={`fa-solid fa-star small ${
                      star <= Math.round(product.ratingsAverage || 0)
                        ? 'rating-color'
                        : 'text-secondary opacity-25'
                    }`}
                  ></i>
                ))}
              </div>
              <span className="small text-muted">
                {product.ratingsAverage} ({product.ratingsQuantity} reviews)
              </span>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-3 mb-2">
              <h3 className="fw-bold text-dark mb-0">{unitPrice} EGP</h3>
              {hasDiscount && (
                <>
                  <span className="text-muted text-decoration-line-through">
                    {product.price} EGP
                  </span>
                  <span className="badge bg-danger rounded-pill">Save {savePercent}%</span>
                </>
              )}
            </div>

            <div className="mb-3">
              <span className="badge bg-main-light text-main rounded-pill px-3 py-1">
                &bull; In Stock ({product.quantity} available)
              </span>
            </div>

            <p className="text-muted mb-4" style={{ whiteSpace: 'pre-line' }}>
              {product.description}
            </p>

            <div className="d-flex flex-wrap align-items-center justify-content-between bg-light rounded-3 p-3 mb-3 gap-3">
              <div className="d-flex align-items-center gap-3">
                <span className="fw-semibold small">Quantity:</span>
                <div className="d-flex align-items-center bg-white border rounded-3">
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    className="btn btn-sm px-3"
                  >
                    -
                  </button>
                  <span className="fw-bold px-2">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.min(product.quantity || 99, prev + 1))}
                    className="btn btn-sm px-3"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-end">
                <span className="text-muted small me-2">Total Price:</span>
                <span className="fw-bold text-main fs-5">
                  {(unitPrice * qty).toFixed(2)} EGP
                </span>
              </div>
            </div>

            <div className="row g-2 mb-3">
              <div className="col-sm-6">
                <button
                  onClick={handleAddCart}
                  disabled={adding}
                  className="btn btn-main w-100 py-2 fw-semibold"
                >
                  <i className="fa-solid fa-cart-shopping me-2"></i>
                  {adding ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
              <div className="col-sm-6">
                <button
                  onClick={handleBuyNow}
                  disabled={adding}
                  className="btn btn-navy w-100 py-2 fw-semibold"
                >
                  <i className="fa-solid fa-bolt me-2"></i>
                  Buy Now
                </button>
              </div>
            </div>

            <div className="d-flex gap-2 mb-4">
              <button
                onClick={() => toggleWishlist(product._id)}
                className={`btn flex-grow-1 ${
                  liked ? 'btn-danger' : 'btn-outline-secondary'
                }`}
              >
                <i className={`${liked ? 'fa-solid' : 'fa-regular'} fa-heart me-2`}></i>
                {liked ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
              <button onClick={handleShare} className="btn btn-outline-secondary px-4">
                <i className="fa-solid fa-share-nodes"></i>
              </button>
            </div>

            <div className="row g-2 pt-3 border-top text-center small text-muted">
              <div className="col-4">
                <i className="fa-solid fa-truck text-main me-1"></i> Free Delivery
              </div>
              <div className="col-4">
                <i className="fa-solid fa-rotate-left text-main me-1"></i> 14 Days Return
              </div>
              <div className="col-4">
                <i className="fa-solid fa-shield-halved text-main me-1"></i> Secure Payment
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card border shadow-sm rounded-4 p-4 mb-5">
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'details' ? 'active text-main fw-semibold' : 'text-muted'}`}
              onClick={() => setActiveTab('details')}
            >
              Product Details
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'reviews' ? 'active text-main fw-semibold' : 'text-muted'}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({reviews.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'shipping' ? 'active text-main fw-semibold' : 'text-muted'}`}
              onClick={() => setActiveTab('shipping')}
            >
              Shipping &amp; Returns
            </button>
          </li>
        </ul>

        {activeTab === 'details' && (
          <div className="row g-4">
            <div className="col-md-6">
              <h6 className="fw-bold mb-2">About this Product</h6>
              <p className="text-muted small" style={{ whiteSpace: 'pre-line' }}>
                {product.description}
              </p>
              <h6 className="fw-bold mt-3 mb-2">Key Features</h6>
              <ul className="list-unstyled small text-muted d-flex flex-column gap-1">
                <li><i className="fa-solid fa-check text-main me-2"></i>100% Authentic &amp; Original</li>
                <li><i className="fa-solid fa-check text-main me-2"></i>Fast Delivery Available</li>
                <li><i className="fa-solid fa-check text-main me-2"></i>Quality Checked Before Dispatch</li>
              </ul>
            </div>
            <div className="col-md-6">
              <h6 className="fw-bold mb-2">Product Information</h6>
              <table className="table table-sm table-bordered small">
                <tbody>
                  <tr>
                    <th className="bg-light w-40">Category</th>
                    <td>{product.category?.name}</td>
                  </tr>
                  <tr>
                    <th className="bg-light">Subcategory</th>
                    <td>{product.subcategory?.map((s) => s.name).join(', ') || '-'}</td>
                  </tr>
                  <tr>
                    <th className="bg-light">Brand</th>
                    <td>{product.brand?.name}</td>
                  </tr>
                  <tr>
                    <th className="bg-light">Items Sold</th>
                    <td>{product.sold || 0}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="row g-4">
            <div className="col-lg-5">
              <h6 className="fw-bold mb-3">
                {editingReviewId ? 'Edit Your Review' : 'Write a Review'}
              </h6>
              {userToken ? (
                <form onSubmit={handleAddReview} className="bg-light p-3 rounded-3">
                  <div className="mb-2">
                    <label className="form-label small fw-semibold">Rating</label>
                    <select
                      className="form-select form-select-sm"
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                    >
                      <option value="5">5 - Excellent</option>
                      <option value="4">4 - Good</option>
                      <option value="3">3 - Average</option>
                      <option value="2">2 - Fair</option>
                      <option value="1">1 - Poor</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Your Review</label>
                    <textarea
                      rows="3"
                      className="form-control"
                      placeholder="Write what you think about this product..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="d-flex gap-2">
                    <button disabled={reviewLoading} className="btn btn-main btn-sm">
                      {reviewLoading
                        ? 'Saving...'
                        : editingReviewId
                        ? 'Update Review'
                        : 'Submit Review'}
                    </button>
                    {editingReviewId && (
                      <button
                        type="button"
                        onClick={cancelEditReview}
                        className="btn btn-outline-secondary btn-sm"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                <p className="text-muted small">
                  <Link to="/login" className="text-main fw-semibold">Sign in</Link> to leave a review.
                </p>
              )}
            </div>

            <div className="col-lg-7">
              {reviews.length === 0 ? (
                <p className="text-muted small">No reviews yet. Be the first to review!</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {reviews.map((rev) => (
                    <div key={rev._id} className="border rounded-3 p-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <strong>{rev.user?.name || 'Customer'}</strong>
                        <div className="d-flex align-items-center gap-2">
                          <span className="small">
                            <i className="fa-solid fa-star rating-color me-1"></i>
                            {rev.rating}
                          </span>
                          {userId && rev.user?._id === userId && (
                            <div className="d-flex gap-1">
                              <button
                                onClick={() => startEditReview(rev)}
                                className="btn btn-sm btn-outline-primary py-0 px-2"
                                title="Edit review"
                              >
                                <i className="fa-solid fa-pen small"></i>
                              </button>
                              <button
                                onClick={() => handleDeleteReview(rev._id)}
                                className="btn btn-sm btn-outline-danger py-0 px-2"
                                title="Delete review"
                              >
                                <i className="fa-solid fa-trash small"></i>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      <p className="mb-0 text-muted small">{rev.review}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="row g-3 small text-muted">
            <div className="col-md-6">
              <h6 className="fw-bold text-dark">Shipping Policy</h6>
              <p className="mb-0">
                Free standard shipping on orders over 500 EGP. Orders are delivered within 2-4 business days across Egypt.
              </p>
            </div>
            <div className="col-md-6">
              <h6 className="fw-bold text-dark">Return Policy</h6>
              <p className="mb-0">
                Easy 14-day return and exchange policy for unused items in original packaging.
              </p>
            </div>
          </div>
        )}
      </div>

      {relatedProducts.length > 0 && (
        <section>
          <div className="section-heading mb-3">
            <span className="section-bar"></span>
            <h4 className="fw-bold mb-0">
              You May Also <span className="text-main">Like</span>
            </h4>
          </div>
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-2 g-sm-3">
            {relatedProducts.map((item) => (
              <div key={item._id} className="col">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
