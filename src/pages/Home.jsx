import { useEffect,useState } from 'react';
import { NavLink } from "react-router-dom";
import styles from "./Home.module.css";
import Card from "../components/Card";

function Home(){
    const [products, setProducts] = useState([]);
    
    useEffect(()=> {
         fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => setProducts(data.products));
        
},[])  
    
    return(
        <main>
        
        <h1 className={styles.title}>Allt du behöver i våra TKSO Shop</h1>
       
        <Card  products={products}/>
        
        </main>
    )
}
export default Home;