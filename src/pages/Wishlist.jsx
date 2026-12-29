import { useContext } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

export default function Wishlist() {
  const { wishlistItems, wishlistLoading, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  if (wishlistLoading) return <Loader text="Loading your wishlist..." />;

  return (
    <div className="container py-5">
      {wishlistItems.length === 0 ? (
        <div className="py-5 my-3 text-center">
          <div
            className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
            style={{ width: '96px', height: '96px' }}
          >
            <i className="fa-regular fa-heart fs-1 text-secondary"></i>
          </div>
          <h2 className="fw-bold mb-2">Your wishlist is empty</h2>
          <p className="text-muted mb-4">
            Save products you love to your wishlist so you can find them easily later.
          </p>
          <Link to="/products" className="btn btn-main rounded-3 px-4 py-2 fw-semibold shadow-sm">
            Browse Products <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>
      ) : (
        <div>
          <div className="small text-muted mb-3">
            <Link to="/" className="text-muted">Home</Link> /{' '}
            <span className="text-dark fw-medium">My Wishlist</span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">My Wishlist</h2>
              <p className="text-muted small mb-0">
                {wishlistItems.length} saved items
              </p>
            </div>
            <Link to="/products" className="btn btn-outline-success btn-sm">
              Continue Shopping
            </Link>
          </div>

          <div className="card border shadow-sm rounded-4 p-3 p-md-4">
            {wishlistItems.map((item, idx) => {
              const prodId = item._id || item.id;
              return (
                <div
                  key={prodId}
                  className={`row align-items-center py-3 g-3 ${
                    idx !== wishlistItems.length - 1 ? 'border-bottom' : ''
                  }`}
                >
                  <div className="col-3 col-md-2">
                    <Link to={`/products/${prodId}`}>
                      <img
                        src={item.imageCover}
                        alt={item.title}
                        className="w-100 rounded border p-1 bg-white"
                        style={{ height: '90px', objectFit: 'contain' }}
                      />
                    </Link>
                  </div>

                  <div className="col-9 col-md-7">
                    <span className="small text-muted d-block">{item.category?.name}</span>
                    <Link to={`/products/${prodId}`} className="text-dark">
                      <h6 className="fw-bold mb-1">{item.title}</h6>
                    </Link>
                    <p className="text-main fw-semibold mb-2">{item.price} EGP</p>
                    <button
                      onClick={() => removeFromWishlist(prodId)}
                      className="btn btn-sm btn-outline-danger py-0 px-2"
                    >
                      <i className="fa-regular fa-trash-can me-1"></i>
                      Remove
                    </button>
                  </div>

                  <div className="col-12 col-md-3 text-md-end">
                    <button
                      onClick={() => addToCart(prodId)}
                      className="btn btn-main btn-sm px-3 py-2"
                    >
                      <i className="fa-solid fa-cart-shopping me-1"></i>
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
