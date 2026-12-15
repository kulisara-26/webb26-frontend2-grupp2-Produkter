import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Hearder from "./components/Hearder";
import Home from "./pages/Home";
import Search from "./pages/Search";
import  { useContext,useState } from "react";
import { ThemeContext } from "./context/ThemeContext";
import DetaljVy from './pages/Detaljvy';import Notfound from "./pages/Notfound";


function App() {
    const { theme }= useContext(ThemeContext);
    const [favorite, setFavorite] = useState([]);

function addFavorite(product) {
  setFavorite([...favorite, product]);
}

function removeFavorite(id){
  setFavorite(favorite.filter((product) => product.id !== id));
}


  return (
    <>
    <div className={theme === "dark"? "dark-theme" : "light-theme"}>
    <Hearder/>
    <main>
      <Routes>
          <Route path="*" element={<Notfound/>} />
          <Route path="/" element={<Home/> }/>
          <Route path="/products" element={<h1></h1>} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<h1></h1>} />
          <Route path="/products/:id" element={<DetaljVy favorites={favorite} addFavorite={addFavorite} removeFavorite={removeFavorite} />} />
    
    </Routes>
    </main> 
     <Footer />
     </div>
    </>
  );
}

export default App;