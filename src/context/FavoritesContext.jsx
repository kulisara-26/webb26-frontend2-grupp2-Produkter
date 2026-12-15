import { useState, createContext } from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorite] = useState([]);

  function addFavorite(product) {
    setFavorite((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  }

    function addFavorite(product) {
        setFavorite((prev) =>
            prev.some((item) => item.id === product.id) ? prev : [...prev, product]
        );
    }

    function removeFavorite(id) {
        setFavorite((prev) => prev.filter((product) => product.id !== id));
    }

    function isFavorite(id) {
        return favorites.some((product) => product.id === id);
    }

    function updateFavorite(id, updates) {
    setFavorite((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite, updateFavorite }}>
            {children}
        </FavoritesContext.Provider>)
}
