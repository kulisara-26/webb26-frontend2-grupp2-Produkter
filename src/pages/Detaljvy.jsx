import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import styles from "./Detaljvy.module.css"
import { FavoritesContext } from "../context/FavoritesContext";



function DetaljVy() {

    const { favorites, addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState(0);
    const [error, setError] = useState(null);


    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then((res) => {
                if (!res.ok) {
                    setError(true);
                    return;
                }
                return res.json();
            })
            .then((data) => {
                if (data) {
                    setProduct(data);
                }
            })

            .catch((error) => {
                setError(true);
            });

    },
        [id]);

    if (error) {
       
        return(
         <>
         <h4>Denna produkt finns inte.</h4>
        <Link to="/">Tillbaka till startsidan</Link>
        
        </>
    )}

    if (!product) {
        return <p>Laddar...</p>;
    }


    return (
        <>
            <button onClick={() => navigate(-1)}>Tillbaka</button>

            <div className={styles.detaljVy}>

                <h1>{product.title}</h1>
                <h2>{product.brand}</h2>
                <img className={styles.productImg} src={product.thumbnail} alt={product.title} />

                <p><strong>Pris:</strong> {product.price} kr</p>

                {isFavorite(product.id) ?(
                    <button onClick={() => removeFavorite(product.id)}>
                        Ta bort från favoriter 🖤
                    </button>
                 ):(
                    <button onClick={() => addFavorite(product)}>Lägg till i favoriter 🤍</button>
                )}
                <p><strong>Produktbeskrivning:</strong> {product.description}</p>





                <section className={styles.reviewSection}>
                    <h3>Recensioner</h3>


                    <div className={styles.review}>
                        <p>Namn: {product.reviews[reviews].reviewerName}</p>
                        <p>Kommentar: {product.reviews[reviews].comment}</p>
                        <p>Betyg: {product.reviews[reviews].rating}</p>


                        <button className={styles.nextBtn} onClick={() => setReviews((reviews + 1) % product.reviews.length)}>Nästa recension</button>

                    </div>

                </section>

            </div>
        </>
    )
}

export default DetaljVy;