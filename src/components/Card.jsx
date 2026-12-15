import { NavLink } from "react-router-dom";
import styles from "./Card.module.css";
function Card ({products = []}){

    return(
        <>
            <div className={styles.productscard}> 
                    {products.map((product) => (
                        <li key={product.id}>
                            <NavLink to= {`/products/${product.id}`}>
                            <img src={product.thumbnail}
                                 alt={product.title}
                                 className={styles.productsImages} />
            
                           
                            <p className={styles.paraBrand}>{product.brand}</p>
                            <p className={styles.parag}>{product.title}</p>
                             <p className={styles.parag}>{product.tags}</p>
                            <p className={styles.paraPrice}>{product.price} $</p>
                            
                            </NavLink>
            
                        </li>
                    )
                    )}
                    </div>

        </>
    )
}
export default Card;