import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import styles from "./MinSamling.module.css";
import { FavoritesContext } from "../context/FavoritesContext";

function MinSamling() {
  const { favorite, removeFavorite, updateFavorite } = useContext(FavoritesContext);
  const favorites = favorite ?? [];

  const [selectedId, setSelectedId] = useState(
    favorites[0] ? String(favorites[0].id) : ""
  );
  const [note, setNote] = useState("");
  const [rating, setRating] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleAddNoteAndRating(event) {
    event.preventDefault();

    const trimmedNote = note.trim();
    const numericRating = Number(rating);

    if (!trimmedNote) {
      setErrorMessage("Skriv en anteckning innan du sparar.");
      return;
    }

    if (!rating || numericRating < 1 || numericRating > 5) {
      setErrorMessage("Välj ett betyg mellan 1 och 5.");
      return;
    }

    const targetId = selectedId ? Number(selectedId) : favorites[0]?.id;
    if (targetId !== undefined) {
      updateFavorite(targetId, { note: trimmedNote, rating: numericRating });
    }

    setNote("");
    setRating("");
    setErrorMessage("");
  }

  function handleRemoveFavorite(idToRemove) {
    const updated = favorites.filter((item) => item.id !== idToRemove);
    removeFavorite(idToRemove);

    if (Number(selectedId) === idToRemove) {
      setSelectedId(updated[0] ? String(updated[0].id) : "");
    }
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.heading}>Min samling</h1>

      {favorites.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Du har inga favoriter än.</p>
          <Link className={styles.emptyLink} to="/">
            Tillbaka till översikten
          </Link>
        </div>
      ) : (
        <>
          <Card products={favorites} />

          <div className={styles.formSection}>
            <h2 className={styles.subHeading}>Anteckning och betyg</h2>

            <form onSubmit={handleAddNoteAndRating}>
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="productSelect">
                  Välj favoritprodukt:
                </label>
                <select
                  id="productSelect"
                  className={styles.select}
                  value={selectedId || favorites[0]?.id || ""}
                  onChange={(e) => setSelectedId(e.target.value)}
                >
                  {favorites.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="noteInput">
                  Anteckning:
                </label>
                <input
                  id="noteInput"
                  className={styles.input}
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Skriv din anteckning..."
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="ratingInput">
                  Betyg (1-5):
                </label>
                <input
                  id="ratingInput"
                  className={styles.input}
                  type="number"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  placeholder="1-5"
                />
              </div>

              {errorMessage && <p className={styles.error}>{errorMessage}</p>}

              <button type="submit" className={styles.submitBtn}>
                Spara anteckning och betyg
              </button>
            </form>
          </div>

          <div className={styles.savedSection}>
            <h2 className={styles.subHeading}>Dina sparade favoriter</h2>
            <ul className={styles.savedList}>
              {favorites.map((item) => (
                <li key={item.id} className={styles.savedItem}>
                  <div className={styles.itemDetails}>
                    <strong>{item.title}</strong>
                    {item.rating && (
                      <span className={styles.ratingBadge}>
                        {" "}
                        - Betyg: {item.rating}/5
                      </span>
                    )}
                    {item.note && (
                      <p className={styles.noteText}>Anteckning: {item.note}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => handleRemoveFavorite(item.id)}
                  >
                    Ta bort favorit
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </section>
  );
}

export default MinSamling;