
import { useState } from "react";
import styles from "./Search.module.css";

function Search() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const [history, setHistory] = useState(() => {
    return JSON.parse(localStorage.getItem("searchHistory") || "[]");
  });

  async function searchProducts(search) {
    setError("");
    setProducts([]);
    setSearched(false);

    if (search.trim() === "") {
      setError("Skriv något i sökfältet.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(search.trim())}`
      );

      if (!response.ok) {
        throw new Error("Något gick fel.");
      }

      const data = await response.json();

      setProducts(data.products);
      setSearched(true);

      const newHistory = [
        search.trim(),
        ...history.filter(item => item !== search.trim())
      ].slice(0, 5);

      setHistory(newHistory);

      localStorage.setItem(
        "searchHistory",
        JSON.stringify(newHistory)
      );

    } catch {
      setError("Kunde inte hämta produkter.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    searchProducts(query);
  }

  return (
    <section className={styles.container}>

      <h1>Sök produkter</h1>

      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Vad söker du?"
          aria-label="Sök produkter"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          Sök
        </button>
      </form>

      {history.length > 0 && (
        <div className={styles.history}>
          <h3>Senaste sökningar</h3>

          {history.map(item => (
            <button
              key={item}
              type="button"
              disabled={loading}
              onClick={() => {
                setQuery(item);
                searchProducts(item);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {error && <p role="alert">{error}</p>}

      {loading && <p>Laddar produkter...</p>}

      {searched && products.length === 0 && (
        <p>Inga resultat hittades.</p>
      )}

      <div className={styles.productGrid}>
        {products.map(product => (
          <article className={styles.productCard} key={product.id}>
            <img
              src={product.thumbnail}
              alt={product.title}
            />

            <h2>{product.title}</h2>

            <p>{product.price} USD</p>
          </article>
        ))}
      </div>

    </section>
  );
}

export default Search;
