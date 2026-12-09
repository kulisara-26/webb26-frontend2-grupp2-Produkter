import { useEffect,useState } from 'react';
import { NavLink } from "react-router-dom";
import styles from "./Home.module.css";
import Card from "../components/Card";

function Home(){
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(()=> {
         fetch("https://dummyjson.com/products")
        .then(res =>{
            if (!res.ok){
                 throw new Error("Kunde inte hämta produkterna. Försök igen senare.");
        } 
        return res.json();
    })
        .then(data => {
        setProducts(data.products)
        setError(false)
    })
    .catch(error => {
        setError(true);
    });
},[]); 
    
    if (error){
        return <Errormessage message={error}/>;
    }
    if (!products){
        return<p> Laddar...</p>;  
    }
    return(
        <main>
        <br/>
        <h1 className={styles.title}>Välkommen till TKSO Shop</h1>
        <h2 className={styles.para}> Det finns en mängder med produkte för kroppvård,groceries, beauty furniture,frukter och fragrances.
          <br/>  Här hittar du alla produkter för man, kvinna och ett stort utbud av doft och funktion. Handla online för bäst pris.</h2>
        
        <h3 className={styles.para1}>Alla produkter </h3>
            <Card  products={products}/>
        
        </main>
    )
}
export default Home;