import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { userToken } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cartId, setCartId] = useState(null);
  const [cartLoading, setCartLoading] = useState(false);

  async function getCart() {
    if (!localStorage.getItem('userToken')) {
      setCartItems([]);
      setCartCount(0);
      setTotalPrice(0);
      setCartId(null);
      return;
    }

    setCartLoading(true);
    try {
      const { data } = await api.get('/cart');
      setCartItems(data.data?.products || []);
      setCartCount(data.numOfCartItems || 0);
      setTotalPrice(data.data?.totalCartPrice || 0);
      setCartId(data.cartId || data.data?._id || null);
    } catch (err) {
      if (err.response?.status === 404) {
        setCartItems([]);
        setCartCount(0);
        setTotalPrice(0);
        setCartId(null);
      }
    } finally {
      setCartLoading(false);
    }
  }

  async function addToCart(productId) {
    if (!userToken) {
      toast.error('Please login first to add products to your cart');
      return false;
    }

    try {
      const { data } = await api.post('/cart', { productId });
      setCartItems(data.data?.products || []);
      setCartCount(data.numOfCartItems || 0);
      setTotalPrice(data.data?.totalCartPrice || 0);
      setCartId(data.cartId || data.data?._id || null);
      toast.success(data.message || 'Product added to cart');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add product to cart');
      return false;
    }
  }

  async function updateCartQuantity(productId, count) {
    try {
      const { data } = await api.put(`/cart/${productId}`, { count });
      setCartItems(data.data?.products || []);
      setCartCount(data.numOfCartItems || 0);
      setTotalPrice(data.data?.totalCartPrice || 0);
      toast.success('Cart updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update quantity');
    }
  }

  async function removeFromCart(productId) {
    try {
      const { data } = await api.delete(`/cart/${productId}`);
      setCartItems(data.data?.products || []);
      setCartCount(data.numOfCartItems || 0);
      setTotalPrice(data.data?.totalCartPrice || 0);
      toast.success('Item removed from cart');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to remove item');
    }
  }

  async function clearCart() {
    try {
      await api.delete('/cart');
      setCartItems([]);
      setCartCount(0);
      setTotalPrice(0);
      setCartId(null);
      toast.success('Cart cleared');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to clear cart');
    }
  }

  function resetLocalCart() {
    setCartItems([]);
    setCartCount(0);
    setTotalPrice(0);
    setCartId(null);
  }

  useEffect(() => {
    if (userToken) {
      getCart();
    } else {
      resetLocalCart();
    }
  }, [userToken]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        totalPrice,
        cartId,
        cartLoading,
        getCart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        resetLocalCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
