
import './App.css'
import { Routes, Route} from "react-router-dom";
import Search from "./pages/Search";

import Footer from "./components/Footer";

import Hearder from "./components/Hearder";



function App() {
  
  return (
    <>
    <Hearder/>
    <main>
      <Routes>
          <Route path="/" element={<h1></h1> }/>
          <Route path="/products" element={<h1></h1>} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<h1></h1>} />
   
   
    </Routes>
    </main>

     <Footer />
    </>
  )
}

export default App
