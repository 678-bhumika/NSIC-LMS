import React, { createContext, useState, useContext, useEffect } from 'react';
import { registerUser, loginUser, getProfile } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // This effect runs once on app load to check localStorage
  useEffect(() => {
    try {
      const storedUserInfo = localStorage.getItem('userInfo');
      if (storedUserInfo) {
        setUserInfo(JSON.parse(storedUserInfo));
      }
    } catch (error) {
      console.error("Failed to parse userInfo from localStorage", error);
      // If data is corrupt, clear it to prevent crashes
      localStorage.removeItem('userInfo');
    }
    setLoading(false);
  }, []);

  // This effect runs whenever the user logs in to fetch their full profile
  useEffect(() => {
    const fetchProfile = async () => {
      if (userInfo) {
        try {
          const { data } = await getProfile();
          setUserProfile(data);
        } catch (error) {
          console.error("Could not fetch user profile, token might be expired.", error);
          logout(); // Log out if the token is invalid
        }
      } else {
        setUserProfile(null);
      }
    };
    fetchProfile();
  }, [userInfo]);

  const login = async (email, password) => {
    const { data } = await loginUser({ email, password });
    // Save token and basic info to localStorage
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUserInfo(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await registerUser({ name, email, password });
    // Save token and basic info to localStorage
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUserInfo(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUserInfo(null);
    setUserProfile(null);
  };

  const fetchUserProfile = async () => {
    // This function can be called to manually refresh the profile
    if (userInfo) {
      try {
        const { data } = await getProfile();
        setUserProfile(data);
      } catch (error) {
        console.error("Could not fetch user profile", error);
        logout();
      }
    }
  };

  return (
    <AuthContext.Provider value={{ userInfo, userProfile, loading, login, register, logout, fetchUserProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

