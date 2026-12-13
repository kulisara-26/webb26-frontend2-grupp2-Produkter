import styles from "./Notfound.module.css";

function Errormessage ({message}){
    return(
        <>
        
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <h1 className={styles.error}>Not Found sidan!</h1>
        <h2 className={styles.errorsms}>Sidan kunde inte hittas produkt</h2>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        </>
    )
}
export default Errormessage;