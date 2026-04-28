
import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritesContextType {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
  favoritesCount: number;
  searchHistory: string[];
  addToHistory: (q: string) => void;
  clearHistory: () => void;
  recentViews: string[];
  addToRecentViews: (id: string) => void;
  clearRecentViews: () => void;
}

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [], isFavorite: () => false, toggleFavorite: () => {}, addFavorite: () => {}, removeFavorite: () => {},
  clearFavorites: () => {}, favoritesCount: 0, searchHistory: [], addToHistory: () => {},
  clearHistory: () => {}, recentViews: [], addToRecentViews: () => {}, clearRecentViews: () => {},
});

const FAVS_KEY = '@tb_favs';
const HIST_KEY = '@tb_hist';
const RECENT_KEY = '@tb_recent';

export const FavoritesProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [recentViews, setRecentViews] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [f, h, r] = await Promise.all([AsyncStorage.getItem(FAVS_KEY), AsyncStorage.getItem(HIST_KEY), AsyncStorage.getItem(RECENT_KEY)]);
        if (f) setFavorites(JSON.parse(f));
        if (h) setSearchHistory(JSON.parse(h));
        if (r) setRecentViews(JSON.parse(r));
      } catch (e) { console.log(e); }
    })();
  }, []);

  const save = (key: string, data: string[]) => AsyncStorage.setItem(key, JSON.stringify(data)).catch(() => {});
  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);
  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev => { const n = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]; save(FAVS_KEY, n); return n; });
  }, []);
  const addFavorite = useCallback((id: string) => {
    setFavorites(prev => { if (prev.includes(id)) return prev; const n = [...prev, id]; save(FAVS_KEY, n); return n; });
  }, []);
  const removeFavorite = useCallback((id: string) => {
    setFavorites(prev => { const n = prev.filter(f => f !== id); save(FAVS_KEY, n); return n; });
  }, []);
  const clearFavorites = useCallback(() => { setFavorites([]); AsyncStorage.removeItem(FAVS_KEY); }, []);
  const addToHistory = useCallback((q: string) => {
    setSearchHistory(prev => { const n = [q, ...prev.filter(h => h !== q)].slice(0, 20); save(HIST_KEY, n); return n; });
  }, []);
  const clearHistory = useCallback(() => { setSearchHistory([]); AsyncStorage.removeItem(HIST_KEY); }, []);
  const addToRecentViews = useCallback((id: string) => {
    setRecentViews(prev => { const n = [id, ...prev.filter(r => r !== id)].slice(0, 30); save(RECENT_KEY, n); return n; });
  }, []);
  const clearRecentViews = useCallback(() => { setRecentViews([]); AsyncStorage.removeItem(RECENT_KEY); }, []);

  return (
    <FavoritesContext.Provider value={{
      favorites, isFavorite, toggleFavorite, addFavorite, removeFavorite, clearFavorites,
      favoritesCount: favorites.length, searchHistory, addToHistory, clearHistory,
      recentViews, addToRecentViews, clearRecentViews,
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
export default FavoritesContext;
