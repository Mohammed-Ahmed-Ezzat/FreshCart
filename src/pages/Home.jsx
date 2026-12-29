import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';

const heroSlides = [
  {
    title: 'Fresh Products Delivered to your Door',
    subtitle: 'Get 20% off your first order',
    primaryBtn: { text: 'Shop Now', link: '/products' },
    secondaryBtn: { text: 'View Deals', link: '/products?sort=-price' },
  },
  {
    title: 'Premium Quality Guaranteed',
    subtitle: 'Fresh from farm to your table',
    primaryBtn: { text: 'Shop Now', link: '/products' },
    secondaryBtn: { text: 'Browse Categories', link: '/categories' },
  },
  {
    title: 'Fast & Free Delivery',
    subtitle: 'Same day delivery available',
    primaryBtn: { text: 'Order Now', link: '/products' },
    secondaryBtn: { text: 'Explore Brands', link: '/brands' },
  },
];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [slideIndex, setSlideIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      setLoading(true);
      try {
        const catRes = await api.get('/categories');
        const prodRes = await api.get('/products?limit=40');
        setCategories(catRes.data.data || []);
        setProducts(prodRes.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  function handlePrevSlide() {
    setSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }

  function handleNextSlide() {
    setSlideIndex((prev) => (prev + 1) % heroSlides.length);
  }

  function handleSubscribe(e) {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error('Please enter your email address');
      return;
    }
    toast.success('Subscribed! Check your inbox for exclusive offers.');
    setNewsletterEmail('');
  }

  if (loading) {
    return <Loader text="Loading FreshCart..." />;
  }

  const currentSlide = heroSlides[slideIndex];

  return (
    <div>
      <section
        className="hero-slider-box"
        style={{
          backgroundImage: `url(${categories[slideIndex % (categories.length || 1)]?.image || ''})`,
        }}
      >
        <div className="hero-overlay"></div>

        <button
          type="button"
          onClick={handlePrevSlide}
          className="hero-arrow-btn d-none d-md-flex"
          style={{ left: '20px' }}
          aria-label="Previous slide"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>

        <div className="container hero-content py-5">
          <div className="col-lg-6">
            <h1 className="display-5 fw-bold mb-3">{currentSlide.title}</h1>
            <p className="fs-5 mb-4 opacity-90">{currentSlide.subtitle}</p>
            <div className="d-flex flex-wrap gap-3">
              <Link
                to={currentSlide.primaryBtn.link}
                className="btn btn-light text-main fw-semibold px-4 py-2 rounded-3"
              >
                {currentSlide.primaryBtn.text}
              </Link>
              <Link
                to={currentSlide.secondaryBtn.link}
                className="btn btn-outline-light fw-semibold px-4 py-2 rounded-3"
              >
                {currentSlide.secondaryBtn.text}
              </Link>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleNextSlide}
          className="hero-arrow-btn d-none d-md-flex"
          style={{ right: '20px' }}
          aria-label="Next slide"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        <div className="hero-dots">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlideIndex(idx)}
              className={`hero-dot ${slideIndex === idx ? 'active' : ''}`}
              aria-label={`Slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </section>

      <section className="py-4" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container">
          <div className="row g-3">
            <div className="col-sm-6 col-lg-3">
              <div className="bg-white border rounded-3 p-3 d-flex align-items-center gap-3 h-100">
                <div className="rounded-3 bg-primary bg-opacity-10 text-primary p-3">
                  <i className="fa-solid fa-truck fs-5"></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Free Shipping</h6>
                  <small className="text-muted">On orders over 500 EGP</small>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="bg-white border rounded-3 p-3 d-flex align-items-center gap-3 h-100">
                <div className="rounded-3 bg-success bg-opacity-10 text-success p-3">
                  <i className="fa-solid fa-shield-halved fs-5"></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Secure Payment</h6>
                  <small className="text-muted">100% secure transactions</small>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="bg-white border rounded-3 p-3 d-flex align-items-center gap-3 h-100">
                <div className="rounded-3 bg-warning bg-opacity-10 text-warning p-3">
                  <i className="fa-solid fa-rotate-left fs-5"></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Easy Returns</h6>
                  <small className="text-muted">14-day return policy</small>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="bg-white border rounded-3 p-3 d-flex align-items-center gap-3 h-100">
                <div className="rounded-3 bg-info bg-opacity-10 text-info p-3">
                  <i className="fa-solid fa-headset fs-5"></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-0">24/7 Support</h6>
                  <small className="text-muted">Dedicated support team</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div className="section-heading">
            <span className="section-bar"></span>
            <h3 className="fw-bold mb-0">
              Shop By <span className="text-main">Category</span>
            </h3>
          </div>
          <Link to="/categories" className="text-main fw-semibold small">
            View All Categories <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>

        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3">
          {categories.map((cat) => (
            <div key={cat._id} className="col">
              <Link
                to={`/categories/${cat._id}`}
                className="category-card d-block p-3 text-center h-100"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="rounded-circle mb-2 mx-auto d-block"
                  style={{ width: '90px', height: '90px', objectFit: 'cover' }}
                />
                <h6 className="fw-semibold small mb-0 text-dark">{cat.name}</h6>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="deal-banner-green p-4 p-md-5 h-100">
              <div className="deal-circle"></div>
              <span className="badge bg-white bg-opacity-25 rounded-pill px-3 py-2 mb-3">
                <i className="fa-solid fa-fire me-1"></i> Deal of the Day
              </span>
              <h3 className="fw-bold mb-2">Fresh Organic Fruits</h3>
              <p className="opacity-90 mb-3">
                Get up to 40% off on selected organic fruits
              </p>
              <div className="d-flex align-items-center gap-3 mb-4">
                <span className="fs-3 fw-bold">40% OFF</span>
                <span className="small opacity-90">Use code: <strong>ORGANIC40</strong></span>
              </div>
              <Link to="/products" className="btn btn-light text-main fw-semibold rounded-pill px-4">
                Shop Now <i className="fa-solid fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>

          <div className="col-md-6">
            <div className="deal-banner-orange p-4 p-md-5 h-100">
              <div className="deal-circle"></div>
              <span className="badge bg-white bg-opacity-25 rounded-pill px-3 py-2 mb-3">
                <i className="fa-solid fa-wand-magic-sparkles me-1"></i> New Arrivals
              </span>
              <h3 className="fw-bold mb-2">Exotic Vegetables</h3>
              <p className="opacity-90 mb-3">
                Discover our latest collection of premium vegetables
              </p>
              <div className="d-flex align-items-center gap-3 mb-4">
                <span className="fs-3 fw-bold">25% OFF</span>
                <span className="small opacity-90">Use code: <strong>FRESH25</strong></span>
              </div>
              <Link
                to="/products?sort=-createdAt"
                className="btn btn-light text-danger fw-semibold rounded-pill px-4"
              >
                Explore Now <i className="fa-solid fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container pb-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div className="section-heading">
            <span className="section-bar"></span>
            <h3 className="fw-bold mb-0">
              Featured <span className="text-main">Products</span>
            </h3>
          </div>
          <Link to="/products" className="text-main fw-semibold small">
            View All Products <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>

        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-2 g-sm-3">
          {products.map((product) => (
            <div key={product._id} className="col">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-5">
        <div className="bg-main-light border rounded-4 p-4 p-md-5">
          <div className="row g-4 align-items-center">
            <div className="col-lg-7">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span className="bg-main text-white rounded-3 p-2 px-3">
                  <i className="fa-regular fa-envelope fs-5"></i>
                </span>
                <div>
                  <div className="text-main fw-bold small">NEWSLETTER</div>
                  <small className="text-muted">50,000+ subscribers</small>
                </div>
              </div>

              <h3 className="fw-bold mb-2">
                Get the Freshest Updates <span className="text-main">Delivered Free</span>
              </h3>
              <p className="text-muted mb-3">
                Weekly recipes, seasonal offers &amp; exclusive member perks.
              </p>

              <div className="d-flex flex-wrap gap-2 mb-4">
                <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                  <i className="fa-solid fa-check text-main me-1"></i> Fresh Picks Weekly
                </span>
                <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                  <i className="fa-solid fa-check text-main me-1"></i> Free Delivery Codes
                </span>
                <span className="badge bg-white text-dark border rounded-pill px-3 py-2 fw-normal">
                  <i className="fa-solid fa-check text-main me-1"></i> Members-Only Deals
                </span>
              </div>

              <form onSubmit={handleSubscribe} className="d-flex flex-wrap gap-2 mb-2">
                <input
                  id="newsletterEmail"
                  name="newsletterEmail"
                  type="email"
                  className="form-control flex-grow-1 newsletter-input"
                  placeholder="you@example.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-main px-4">
                  Subscribe <i className="fa-solid fa-arrow-right ms-1"></i>
                </button>
              </form>
              <small className="text-muted">Unsubscribe anytime. No spam, ever.</small>
            </div>

            <div className="col-lg-5">
              <div className="bg-navy text-white rounded-4 p-4">
                <span className="badge bg-success bg-opacity-25 text-success mb-3 px-3 py-2 rounded-pill">
                  <i className="fa-solid fa-mobile-screen me-1"></i> MOBILE APP
                </span>
                <h4 className="fw-bold mb-2">Shop Faster on Our App</h4>
                <p className="text-secondary small mb-4">
                  Get app-exclusive deals &amp; 15% off your first order.
                </p>

                <div className="d-flex flex-column gap-2 mb-4">
                  <a
                    href="#app-store"
                    className="btn btn-dark border border-secondary text-start d-flex align-items-center gap-3 py-2 px-3"
                  >
                    <i className="fa-brands fa-apple fs-3"></i>
                    <div>
                      <div style={{ fontSize: '10px' }} className="text-secondary">
                        DOWNLOAD ON
                      </div>
                      <div className="fw-semibold">App Store</div>
                    </div>
                  </a>

                  <a
                    href="#google-play"
                    className="btn btn-dark border border-secondary text-start d-flex align-items-center gap-3 py-2 px-3"
                  >
                    <i className="fa-brands fa-google-play fs-4"></i>
                    <div>
                      <div style={{ fontSize: '10px' }} className="text-secondary">
                        GET IT ON
                      </div>
                      <div className="fw-semibold">Google Play</div>
                    </div>
                  </a>
                </div>

                <div className="small text-secondary">
                  <i className="fa-solid fa-star rating-color me-1"></i>
                  <i className="fa-solid fa-star rating-color me-1"></i>
                  <i className="fa-solid fa-star rating-color me-1"></i>
                  <i className="fa-solid fa-star rating-color me-1"></i>
                  <i className="fa-solid fa-star rating-color me-2"></i>
                  <span className="text-white fw-semibold">4.9</span> &bull; 100K+ downloads
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
