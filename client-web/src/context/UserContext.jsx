import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export const UserContext = createContext();

const defaultProfile = {
  goal: 'Weight loss',
  age: '28',
  weight: '72',
  height: '176',
  activity: 'Moderate',
  diet: 'Balanced',
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [profile, setProfile] = useState(() => {
    const storedProfile = localStorage.getItem('profile');
    return storedProfile ? JSON.parse(storedProfile) : defaultProfile;
  });
  const [onboardingComplete, setOnboardingComplete] = useState(() => {
    const stored = localStorage.getItem('onboardingComplete');
    return stored === 'true';
  });
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem('theme');
    return storedTheme || 'dark';
  });
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const login = async (email, password) => {
    try {
      const { data } = await API.post('/auth/login', { email, password });
      const nextUser = data.user;
      localStorage.setItem('user', JSON.stringify(nextUser));
      localStorage.setItem('token', data.token);
      setUser(nextUser);
      navigate('/');
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const register = async (name, email, password) => {
    try {
      const { data } = await API.post('/auth/register', { name, email, password });
      const nextUser = data.user;
      localStorage.setItem('user', JSON.stringify(nextUser));
      localStorage.setItem('token', data.token);
      setUser(nextUser);
      navigate('/');
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  const updateProfile = (updates) => {
    const nextProfile = { ...profile, ...updates };
    setProfile(nextProfile);
    localStorage.setItem('profile', JSON.stringify(nextProfile));
  };

  const markOnboardingComplete = () => {
    setOnboardingComplete(true);
    localStorage.setItem('onboardingComplete', 'true');
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('profile');
    localStorage.removeItem('onboardingComplete');
    setUser(null);
    setProfile(defaultProfile);
    setOnboardingComplete(false);
    navigate('/login');
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        profile,
        onboardingComplete,
        theme,
        login,
        register,
        logout,
        updateProfile,
        markOnboardingComplete,
        toggleTheme,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
