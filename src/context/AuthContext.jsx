import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('malarianet_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // Persist user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('malarianet_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('malarianet_user');
    }
  }, [user]);

  const signIn = (email, password) => {
    // Simulated auth — in production replace with real API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Accept any email/password for demo; reject obviously bad inputs
        if (!email.includes('@') || password.length < 6) {
          reject(new Error('Invalid email or password (min 6 chars).'));
          return;
        }
        const name = email.split('@')[0];
        const newUser = {
          id: btoa(email),
          email,
          name: name.charAt(0).toUpperCase() + name.slice(1),
          avatar: name.charAt(0).toUpperCase(),
          joinedAt: new Date().toISOString(),
        };
        setUser(newUser);
        resolve(newUser);
      }, 900);
    });
  };

  const signUp = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email.includes('@') || password.length < 6) {
          reject(new Error('Invalid email or password (min 6 chars).'));
          return;
        }
        if (!name.trim()) {
          reject(new Error('Name is required.'));
          return;
        }
        const newUser = {
          id: btoa(email),
          email,
          name: name.trim(),
          avatar: name.trim().charAt(0).toUpperCase(),
          joinedAt: new Date().toISOString(),
        };
        setUser(newUser);
        resolve(newUser);
      }, 900);
    });
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
