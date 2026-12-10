import styles from "./Footer.module.css";
function Footer(){
    return(
        <>
        <footer className={styles.footer}>
            <p>@2026 Gropp2.Produkter - Examinerande projektarbete frontend 2</p>
            <p className ={styles.small}>Copyright 2026@ E-handel av TKSO.</p>
        </footer>
        </>
    )
}
export default Footer;