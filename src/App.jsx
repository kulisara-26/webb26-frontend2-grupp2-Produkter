import './App.css'
import { Routes, Route} from "react-router-dom";
import Footer from "./components/Footer";
import Hearder from "./components/Hearder";
import Home from "./pages/Home";
import Search from "./pages/Search";
import  { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Notfound from "./pages/Notfound";


function App() {
    const { theme }= useContext(ThemeContext);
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
    
    </Routes>
    </main> 
     <Footer />
     </div>
    </>

  )
}

export default App
