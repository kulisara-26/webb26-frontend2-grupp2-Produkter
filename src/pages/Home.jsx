import { useEffect,useState } from 'react';
import { NavLink } from "react-router-dom";
import styles from "./Home.module.css";
import Card from "../components/Card";
import Errormessage from "./Notfound";

function Home(){
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=> {
         fetch("https://dummyjson.com/products?limit=0")
        .then(res =>{
            if (!res.ok){
                 throw new Error("Kunde inte hämta produkterna. Försök igen senare.");
        } 
        return res.json();
    })
        .then(data => {
        setProducts(data.products)
    })
    .catch(error => {
        setError(error.message);
    })
    .finally(() =>{
        setLoading(false);
    });
},[]); 
    if (loading){
        return<p>Laddar....</p>
    }
    if (error){
        return <Errormessage message={error}/>;
    }
   

    return(
        <main>
        <br/>
        <h1 className={styles.title}>Välkommen till TKSO Shop</h1>
        <h2 className={styles.para}> Det finns en mängder med produkte för kroppvård,groceries, beauty furniture,frukter och fragrances.
          <br/>  Här hittar du alla produkter för man, kvinna och ett stort utbud av doft och funktion. Handla online för bäst pris.</h2>
        
        <h3 className={styles.para1}>Alla produkter </h3>
            {products.length > 0 ? (<Card  products={products} />)
            :(<p>Inga produkter hittades.</p>) }
        
                 </main>
    )
}
export default Home;