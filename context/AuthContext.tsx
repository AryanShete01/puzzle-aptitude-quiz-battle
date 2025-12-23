
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
// --- !! IMPORTANT !! ---
// In a real app, you would uncomment these imports and the related code.
// import { User as FirebaseUser, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, signInWithPopup } from 'firebase/auth';
// import { auth, googleProvider } from '../lib/firebase';

// Mock User type for boilerplate. In a real app, this would be `FirebaseUser | null`.
type User = {
    uid: string;
    email: string | null;
    displayName: string | null;
} | null;

interface AuthContextType {
  user: User;
  loading: boolean;
  login: (email: string, pass: string) => Promise<any>;
  signup: (email: string, pass: string) => Promise<any>;
  logout: () => Promise<void>;
  signInWithGoogle: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock auth functions for the sandbox environment.
const mockAuth = {
    login: (email: string, pass: string) => new Promise(res => setTimeout(() => res({ user: { uid: 'mock-uid-123', email, displayName: 'Mock User' } }), 1000)),
    signup: (email: string, pass: string) => new Promise(res => setTimeout(() => res({ user: { uid: 'mock-uid-123', email, displayName: 'Mock User' } }), 1000)),
    logout: () => new Promise<void>(res => setTimeout(res, 500)),
    signInWithGoogle: () => new Promise(res => setTimeout(() => res({ user: { uid: 'mock-uid-456', email: 'googleuser@example.com', displayName: 'Google User' } }), 1000)),
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // --- !! REAL IMPLEMENTATION !! ---
    // This is how you would listen for auth state changes with Firebase.
    // To go live, uncomment this block and remove the mock `setTimeout`.
    /*
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
    */

    // --- Mock implementation for the sandbox ---
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const login = async (email, pass) => {
    // Real: const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    const res = await mockAuth.login(email, pass);
    setUser((res as { user: User }).user);
    return res;
  };
  
  const signup = async (email, pass) => {
    // Real: const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const res = await mockAuth.signup(email, pass);
    setUser((res as { user: User }).user);
    return res;
  };

  const logout = async () => {
    // Real: await signOut(auth);
    await mockAuth.logout();
    setUser(null);
  };
  
  const signInWithGoogle = async () => {
    // Real: const result = await signInWithPopup(auth, googleProvider);
    const res = await mockAuth.signInWithGoogle();
    setUser((res as { user: User }).user);
    return res;
  };

  const value = { user, loading, login, signup, logout, signInWithGoogle };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
