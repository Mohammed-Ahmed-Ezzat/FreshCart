import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/api';
import { AuthContext } from './AuthContext';

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { userToken } = useContext(AuthContext);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  async function getWishlist() {
    if (!localStorage.getItem('userToken')) {
      setWishlistItems([]);
      setWishlistIds([]);
      return;
    }

    setWishlistLoading(true);
    try {
      const { data } = await api.get('/wishlist');
      const items = data.data || [];
      setWishlistItems(items);
      setWishlistIds(items.map((item) => item._id || item.id));
    } catch (err) {
      setWishlistItems([]);
      setWishlistIds([]);
    } finally {
      setWishlistLoading(false);
    }
  }

  async function addToWishlist(productId) {
    if (!userToken) {
      toast.error('Please login first to add to wishlist');
      return;
    }

    try {
      const { data } = await api.post('/wishlist', { productId });
      setWishlistIds(data.data || []);
      toast.success(data.message || 'Added to wishlist');
      getWishlist();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to wishlist');
    }
  }

  async function removeFromWishlist(productId) {
    try {
      const { data } = await api.delete(`/wishlist/${productId}`);
      setWishlistIds(data.data || []);
      setWishlistItems((prev) => prev.filter((item) => (item._id || item.id) !== productId));
      toast.success(data.message || 'Removed from wishlist');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to remove from wishlist');
    }
  }

  function isInWishlist(productId) {
    return wishlistIds.includes(productId);
  }

  function toggleWishlist(productId) {
    if (isInWishlist(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  }

  useEffect(() => {
    if (userToken) {
      getWishlist();
    } else {
      setWishlistItems([]);
      setWishlistIds([]);
    }
  }, [userToken]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistIds,
        wishlistLoading,
        getWishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
