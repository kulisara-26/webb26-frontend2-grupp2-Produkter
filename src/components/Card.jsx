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
            
                            <h2 className={styles.title}>{product.title}</h2>
                            </NavLink>
            
                        </li>
                    )
                    )}
                    </div>

        </>
    )
}
export default Card;