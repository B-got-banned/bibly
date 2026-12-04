import React, { createContext, useContext, useEffect, useState } from 'react';
import { getItem, setItem, removeItem } from '../services/storage';

// OWNER: Daniel.
// For Monday this is a MOCK login: tapping "Continue with Google/Apple" just stores a fake user on the phone.
// (Real Google/Apple sign-in needs a custom dev build + developer accounts — not realistic for us.)
// STRETCH GOAL: swap signIn() for Firebase email/password auth. Screens won't need to change.

const AuthContext = createContext(null);
const KEY = 'bibly:user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getItem(KEY).then((saved) => {
      setUser(saved);
      setLoading(false);
    });
  }, []);

  // provider: 'google' | 'apple'
  const signIn = async (provider) => {
    const fake = { id: Date.now().toString(), name: 'Friend', provider };
    await setItem(KEY, fake);
    setUser(fake);
  };

  const signOut = async () => {
    await removeItem(KEY);
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, signIn, signOut }}>{children}</AuthContext.Provider>;
}

// const { user, signIn, signOut } = useAuth();
export const useAuth = () => useContext(AuthContext);
