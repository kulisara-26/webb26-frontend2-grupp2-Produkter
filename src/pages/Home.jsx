import { useEffect,useState } from 'react';
import { NavLink } from "react-router-dom";
import styles from "./Home.module.css";

function Home(){
    const [products, setProducts] = useState([]);
    
    useEffect(()=> {
         fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => setProducts(data.products));
        
},[])  
    
    return(
        <main>
        <h1 className={styles.title}>Alla produkter</h1>
        <div className={styles.productscard}> 
        {products.map((product) => (
            <li key={product.id}>
                <NavLink to= {`/products/${product.id}`}>
                <img src={product.thumbnail}
                     alt={product.title}
                     className={styles.productsImages} />

                <h2 className={styles.title}>{product.title}</h2>
                </NavLink>

            </li>
        )
        )}
        </div>
        
        
        </main>
    )
}
export default Home;