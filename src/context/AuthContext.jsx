import { createContext, useEffect, useState } from 'react';
import api from '../api/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [userToken, setUserToken] = useState(localStorage.getItem('userToken'));
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('userData');
    return saved ? JSON.parse(saved) : null;
  });
  const [userId, setUserId] = useState(null);

  function saveUserSession(token, user) {
    localStorage.setItem('userToken', token);
    setUserToken(token);
    if (user) {
      localStorage.setItem('userData', JSON.stringify(user));
      setUserData(user);
    }
  }

  function logout() {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    setUserToken(null);
    setUserData(null);
    setUserId(null);
  }

  async function verifyUserToken() {
    if (!userToken) return;
    try {
      const { data } = await api.get('/auth/verifyToken');
      if (data.decoded?.id) {
        setUserId(data.decoded.id);
      }
      if (!userData && data.decoded?.name) {
        setUserData({ name: data.decoded.name, role: data.decoded.role });
      }
    } catch (err) {
      // Token expired or invalid
      if (err.response?.status === 401) {
        logout();
      }
    }
  }

  useEffect(() => {
    if (userToken) {
      verifyUserToken();
    }
  }, [userToken]);

  return (
    <AuthContext.Provider
      value={{
        userToken,
        userData,
        userId,
        setUserData,
        saveUserSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
