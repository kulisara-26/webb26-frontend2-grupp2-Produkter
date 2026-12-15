import { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";

function MinSamling({ favorites = [], setFavorites }) {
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

    setFavorites((prevFavorites) =>
      prevFavorites.map((item) =>
        item.id === targetId
          ? { ...item, note: trimmedNote, rating: numericRating }
          : item
      )
    );

    setNote("");
    setRating("");
    setErrorMessage("");
  }

  function handleRemoveFavorite(idToRemove) {
    const updated = favorites.filter((item) => item.id !== idToRemove);
    setFavorites(updated);

    if (Number(selectedId) === idToRemove) {
      setSelectedId(updated[0] ? String(updated[0].id) : "");
    }
  }

  return (
    <section>
      <h1>Min samling</h1>

      {favorites.length === 0 ? (
        <div>
          <p>Du har inga favoriter än.</p>
          <Link to="/">Tillbaka till översikten</Link>
        </div>
      ) : (
        <>
          <Card products={favorites} />

          <div>
            <h2>Anteckning och betyg</h2>

            <form onSubmit={handleAddNoteAndRating}>
              <div>
                <label htmlFor="productSelect">Välj favoritprodukt:</label>
                <select
                  id="productSelect"
                  value={selectedId || favorites[0].id}
                  onChange={(e) => setSelectedId(e.target.value)}
                >
                  {favorites.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="noteInput">Anteckning:</label>
                <input
                  id="noteInput"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Skriv din anteckning..."
                />
              </div>

              <div>
                <label htmlFor="ratingInput">Betyg (1–5):</label>
                <input
                  id="ratingInput"
                  type="number"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  placeholder="1–5"
                />
              </div>

              {errorMessage && <p>{errorMessage}</p>}

              <button type="submit">Spara anteckning och betyg</button>
            </form>
          </div>

          <div>
            <h2>Dina sparade favoriter</h2>
            <ul>
              {favorites.map((item) => (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  {item.rating && <span> — Betyg: {item.rating}/5</span>}
                  {item.note && <p>Anteckning: {item.note}</p>}
                  <button
                    type="button"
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