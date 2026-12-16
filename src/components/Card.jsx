
import { useContext } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Card.module.css";
import { FavoritesContext } from "../context/FavoritesContext";

function Card({ products = [], showFavoriteButton = false }) {
  const { addFavorite, removeFavorite, isFavorite } =
    useContext(FavoritesContext);

  const handleFavoriteClick = (product) => {
    const favoriteItem = {
      id: product.id,
      title: product.title ?? product.name ?? "Okänd produkt",
      price: product.price ?? 0,
      image: product.thumbnail ?? product.image ?? product.images?.[0] ?? "",
      thumbnail: product.thumbnail ?? product.image ?? product.images?.[0] ?? "",
      brand: product.brand ?? "",
    };

    if (isFavorite(product.id)) {
      removeFavorite(product.id);
    } else {
      addFavorite(favoriteItem);
    }
  };

  return (
    <ul className={styles.productscard}>
      {products.map((product) => {
        const saved = isFavorite(product.id);

        return (
          <li key={product.id}>
            <NavLink to={`/products/${product.id}`}>
              <img
                src={product.thumbnail}
                alt={product.title}
                className={styles.productsImages}
              />
              <p className={styles.paraBrand}>{product.brand}</p>
              <p className={styles.parag}>{product.title}</p>
              <p className={styles.paraPrice}>
                Pris: {product.price} kr
              </p>
            </NavLink>

            {showFavoriteButton && (
              <button
                type="button"
                onClick={() => handleFavoriteClick(product)}
              >
                {saved
                  ? "Ta bort från favoriter"
                  : "Lägg till i favoriter"}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default Card;
