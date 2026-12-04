import { NavLink } from "react-router-dom";
import styles from "./Hearder.module.css";

function Hearder(){
    return(
    <header className={styles.header}>
        <div className={styles.inner}>
        <NavLink to ="/" className={styles.logo}>TKSO Shop</NavLink>
        <nav>
            <NavLink to ="/"className={styles.home}>Home</NavLink>
            <NavLink to ="/products"className={styles.produkt}>Produkter</NavLink>
            <NavLink to ="/search"className={styles.sok}>Sök-Produkt</NavLink>
            <NavLink to = "/favorites"className={styles.favorites}>Favorites  </NavLink>
        </nav>
        </div>
        </header>
    
 )   
}
export default Hearder;