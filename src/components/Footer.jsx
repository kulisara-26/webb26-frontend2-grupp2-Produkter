import styles from "./Footer.module.css";
function Footer(){
    return(
        <>
        <footer className={styles.footer}>
            <p>@2026 Gropp2.Produkter - Examinerande projektarbete frontend 2</p>
            <p className ={styles.small}>All data kommer från DummyJSON.</p>
        </footer>
        </>
    )
}
export default Footer;