import react from "../../assets/react.svg"
import vite from '../../assets/vite.svg'
import hero from '../../assets/hero.png'
import styles from './Home.module.css'

function Home() {
    return (
        <main className={styles.content}>
            <h1>Welcome to Odin Shopping Cart!</h1>
            <p>Here is a picture of React, Vite, and Hero logo.</p>
            <div className={styles.images}>
                <img src={react} alt="react logo" className={styles.image} />
                <img src={vite} alt="vite logo" className={styles.image} />
                <img src={hero} alt="hero logo" className={styles.image} />
            </div>
        </main>
    )
}

export default Home;