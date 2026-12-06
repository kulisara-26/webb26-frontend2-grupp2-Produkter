
import './App.css'
import { Routes, Route} from "react-router-dom";

import Footer from "./components/Footer";

import Hearder from "./components/Hearder";

import MinSamling from "./MinSamling";
function App() {
  
  return (
    <>
    <Hearder/>
    <main>
      <Routes>
          <Route path="/" element={<h1></h1> }/>
          <Route path="/products" element={<h1></h1>} />
          <Route path="/search" element={<h1></h1>} />
          <Route path="/favorites" element={<MinSamling />} />
   
   
    </Routes>
    </main>

     <Footer />
    </>
  )
}

export default App
