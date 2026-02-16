import React, { createContext, useState, useEffect } from 'react';
import { db, auth } from '../firebase'; 
import { collection, onSnapshot, doc, getDoc } from 'firebase/firestore'; 
import { onAuthStateChanged, signOut } from 'firebase/auth'; 

export const AppContext = createContext();

// 👇 الاسم هنا AppProvider
export const AppProvider = ({ children }) => {
  // 1. إعدادات الثيم والمفضلة
  const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark');
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favorites') || '[]'));
  
  // 2. إعدادات المستخدم
  const [user, setUser] = useState(null); 
  const [firebaseUser, setFirebaseUser] = useState(null); 
  const [authLoading, setAuthLoading] = useState(true); 

  // 3. إعدادات العقارات
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- التأثيرات (Effects) ---

  // جلب المستخدم
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setFirebaseUser(currentUser);
      if (currentUser) {
        try {
          const userDocRef = doc(db, "users", currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            setUser(userDocSnap.data().officeName);
          } else {
            setUser(currentUser.email.split('@')[0]);
          }
        } catch (error) {
          console.error(error);
          setUser(currentUser.email.split('@')[0]);
        }
      } else {
        setUser(null);
      }
      setAuthLoading(false); 
    });
    return () => unsubscribeAuth();
  }, []);

  // جلب العقارات
  useEffect(() => {
    const unsubscribeData = onSnapshot(collection(db, "listings"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setListings(data);
      setLoading(false);
    });
    return () => unsubscribeData();
  }, []);

  // الثيم
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // --- الدوال المساعدة ---

  const handleLogout = async () => {
    try { await signOut(auth); } catch (error) { console.error(error); }
  };

  const toggleFavorite = (e, id) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    let newFavs;
    if (favorites.includes(id)) newFavs = favorites.filter(favId => favId !== id);
    else newFavs = [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('favorites', JSON.stringify(newFavs)); 
  };

  return (
    <AppContext.Provider value={{ 
      isDark, setIsDark, 
      user, firebaseUser, authLoading,
      handleLogout, favorites, toggleFavorite,
      listings, loading 
    }}>
      {children}
    </AppContext.Provider>
  );
};