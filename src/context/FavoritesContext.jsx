import { useState, createContext, useEffect } from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  
    const [favorite, setFavorite] = useState(() => {
        const savedFavorites = localStorage.getItem("favorites");
        return savedFavorites ? JSON.parse(savedFavorites): [];
    });

    useEffect(()=> {
        localStorage.setItem("favorites", JSON.stringify(favorite));
    },[favorite]);

  function addFavorite(product) {
    setFavorite((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  }

  function removeFavorite(id) {
    setFavorite((prev) => prev.filter((product) => product.id !== id));
  }

  function isFavorite(id) {
    return favorite.some((product) => product.id === id);
  }

  function updateFavorite(id, updates) {
    setFavorite((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }

  return (
    <FavoritesContext.Provider
      value={{ favorite, addFavorite, removeFavorite, isFavorite, updateFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
