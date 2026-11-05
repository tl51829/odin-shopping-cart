import { Link } from 'react-router';
import styles from './NavBar.module.css'

function NavBar({ items }) {
    const numItems = Object.values(items).reduce((sum, value) => sum + value, 0);

    return (
        <nav class={styles.navbar}>
            <Link to="home" class={styles.link}>Home</Link>
            <Link to="shop" class={styles.link}>Shop</Link>
            <Link to="cart" class={styles.link}>Cart <span>{numItems}</span></Link> 
        </nav>
    )
}

export default NavBar;