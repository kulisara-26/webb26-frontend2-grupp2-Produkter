import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Hearder from "./components/Hearder";
import Home from "./pages/Home";
import MinSamling from "./pages/MinSamling";

function App() {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      title: "Essence Mascara Lash Princess",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
      note: "",
      rating: "",
    },
  ]);

  return (
    <>
      <Hearder />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<h1>Produkter</h1>} />
          <Route path="/search" element={<h1>Sök</h1>} />
          <Route
            path="/favorites"
            element={
              <MinSamling
                favorites={favorites}
                setFavorites={setFavorites}
              />
            }
          />
          <Route path="*" element={<h1>404 - Sidan hittades inte</h1>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;