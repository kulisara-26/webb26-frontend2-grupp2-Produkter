import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Hearder from "./components/Hearder";
import Home from "./pages/Home";
import Search from "./pages/Search";
import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import DetaljVy from "./pages/Detaljvy";
import Notfound from "./pages/Notfound";
import MinSamling from "./pages/MinSamling";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      <div className={theme === "dark" ? "dark-theme" : "light-theme"}>
        <Hearder />
        <main>
          <Routes>
            <Route path="*" element={<Notfound />} />
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<h1></h1>} />
            <Route path="/search" element={<Search />} />
            <Route path="/favorites" element={<MinSamling />} />
            <Route path="/products/:id" element={<DetaljVy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
