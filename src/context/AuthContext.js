import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  getItem,
  setItem,
  removeItem,
} from '../services/storage';

// OWNER: Daniel
// MOCK authentication for Bibly.

const AuthContext = createContext(null);

const KEY = 'bibly:user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load saved user when the app opens
  useEffect(() => {
    const loadUser = async () => {
      try {
        const savedUser = await getItem(KEY);
        setUser(savedUser || null);
      } catch (error) {
        console.error('Error loading user:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  // Mock Google and Apple sign-in
  const signIn = async (provider) => {
    try {
      if (provider !== 'google' && provider !== 'apple') {
        throw new Error('Unsupported sign-in provider');
      }

      const newUser = {
        id: Date.now().toString(),
        name: 'Friend',
        provider: provider,
      };

      await setItem(KEY, newUser);

      setUser(newUser);

      return newUser;
    } catch (error) {
      console.error('Sign-in error:', error);
      throw error;
    }
  };

  // Sign out user
  const signOut = async () => {
    try {
      await removeItem(KEY);
      setUser(null);
    } catch (error) {
      console.error('Sign-out error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
};