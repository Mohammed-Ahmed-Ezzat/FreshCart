import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);
  const [adding, setAdding] = useState(false);

  const productId = product._id || product.id;
  const liked = isInWishlist(productId);

  const hasDiscount =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
    : 0;

  async function handleAddToCart() {
    setAdding(true);
    await addToCart(productId);
    setAdding(false);
  }

  return (
    <div className="product-card p-2 p-sm-3 h-100 d-flex flex-column justify-content-between position-relative">
      {hasDiscount && (
        <span
          className="badge bg-danger rounded-pill position-absolute top-0 start-0 m-2"
          style={{ zIndex: 2, fontSize: '11px' }}
        >
          -{discountPercent}%
        </span>
      )}

      <div className="product-actions">
        <button
          type="button"
          onClick={() => toggleWishlist(productId)}
          className="product-action-btn shadow-sm"
          title={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <i className={`${liked ? 'fa-solid text-danger' : 'fa-regular'} fa-heart`}></i>
        </button>

        {product.category?._id && (
          <Link
            to={`/categories/${product.category._id}`}
            className="product-action-btn shadow-sm"
            title={`More in ${product.category.name}`}
          >
            <i className="fa-solid fa-arrows-rotate"></i>
          </Link>
        )}

        <Link
          to={`/products/${productId}`}
          className="product-action-btn shadow-sm"
          title="View product details"
        >
          <i className="fa-regular fa-eye"></i>
        </Link>
      </div>

      <div>
        <Link to={`/products/${productId}`} className="d-block mb-2">
          <img
            src={product.imageCover}
            alt={product.title}
            className="w-100 rounded product-card-img"
          />
        </Link>

        <span className="text-muted d-block" style={{ fontSize: '12px' }}>
          {product.category?.name}
        </span>

        <Link to={`/products/${productId}`} className="d-block">
          <h6
            className="fw-semibold mt-1 mb-2 text-dark"
            style={{
              fontSize: '14px',
              lineHeight: '19px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              height: '38px',
            }}
          >
            {product.title}
          </h6>
        </Link>

        <div className="d-flex align-items-center gap-1 mb-2" style={{ fontSize: '12px' }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <i
              key={star}
              className={`fa-solid fa-star ${
                star <= Math.round(product.ratingsAverage || 0)
                  ? 'rating-color'
                  : 'text-secondary opacity-25'
              }`}
            ></i>
          ))}
          <span className="text-muted ms-1">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center gap-1 pt-1">
        <div>
          {hasDiscount ? (
            <div className="d-flex flex-wrap align-items-center gap-1 gap-sm-2">
              <span className="fw-bold text-main small">{product.priceAfterDiscount} EGP</span>
              <span className="text-muted text-decoration-line-through" style={{ fontSize: '11px' }}>
                {product.price} EGP
              </span>
            </div>
          ) : (
            <span className="fw-bold text-dark small">{product.price} EGP</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
          className="add-circle-btn"
          title="Add to Cart"
        >
          {adding ? (
            <span className="spinner-border spinner-border-sm"></span>
          ) : (
            <i className="fa-solid fa-plus"></i>
          )}
        </button>
      </div>
    </div>
  );
}
