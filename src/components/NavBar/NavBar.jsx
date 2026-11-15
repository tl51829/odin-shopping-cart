import { Link } from 'react-router';
import styles from './NavBar.module.css'

function NavBar({ items }) {
    const numItems = Object.values(items).reduce((sum, item) => sum + item.numItems, 0);

    return (
        <nav className={styles.navbar}>
            <Link to="home" className={styles.link}>Home</Link>
            <Link to="shop" className={styles.link}>Shop</Link>
            <Link to="cart" className={styles.link} aria-label={`Cart, ${numItems} items`}>Cart <span className={styles.numItems} aria-live="polite" aria-atomic="true">{numItems > 0 ? numItems : ""}</span></Link> 
        </nav>
    )
}

export default NavBar;