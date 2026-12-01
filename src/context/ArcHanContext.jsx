import { createContext, useContext, useState } from 'react';

const ArcHanContext = createContext();

export function ArcHanProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);
  const [userReviews, setUserReviews] = useState([]);

  const toggleWatchlist = (movie) => {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      return exists ? prev.filter((item) => item.id !== movie.id) : [...prev, movie];
    });
  };

  const isInWatchlist = (id) => watchlist.some((item) => item.id === id);

  const addReview = (review) => {
    setUserReviews((prev) => [{ id: Date.now(), ...review }, ...prev]);
  };

  return (
    <ArcHanContext.Provider
      value={{ watchlist, toggleWatchlist, isInWatchlist, userReviews, addReview }}
    >
      {children}
    </ArcHanContext.Provider>
  );
}

export function useArcHan() {
  return useContext(ArcHanContext);
}