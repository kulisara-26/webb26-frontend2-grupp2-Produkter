import { NavLink } from "react-router-dom";
import styles from "./Hearder.module.css";
import { useContext } from "react";
import {ThemeContext} from "../context/ThemeContext";
function Hearder(){
    const{theme, toggleTheme} = useContext(ThemeContext);
   
    return(
        <>
    <header className={styles.header}>
        
        <NavLink to ="/" className={styles.logo}>TKSO ShoP</NavLink>
        <div>
        <nav>
            <NavLink to ="/" end className={({isActive}) => isActive? styles.active : styles.link}> Hem</NavLink>
            <NavLink to ="/products" className={({isActive}) => isActive? styles.active : styles.link}> Produkter</NavLink>
            <NavLink to ="/search" className={({isActive}) => isActive? styles.active : styles.link}> Sök-Produkt</NavLink>
            <NavLink to = "/favorites" className={({isActive}) => isActive? styles.active : styles.link}> Favoriter  </NavLink>
            
            <button className= {styles.themebutton}onClick={toggleTheme}>
                {theme === "light" ? "Dark mode" : "Light mode"}
            </button>
       </nav>
        </div>
        </header>
    </>
 )   
}
export default Hearder;