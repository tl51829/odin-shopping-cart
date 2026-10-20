import react from "../../assets/react.svg"
import vite from '../../assets/vite.svg'
import hero from '../../assets/hero.png'
import styles from './Home.module.css'

function Home() {
    return (
        <main class={styles.content}>
            <h1>Welcome to Odin Shopping Cart!</h1>
            <p>Here is a picture of React, Vite, and Hero logo.</p>
            <div class={styles.images}>
                <img src={react} alt="react logo" class={styles.image} />
                <img src={vite} alt="vite logo" class={styles.image} />
                <img src={hero} alt="hero logo" class={styles.image} />
            </div>
        </main>
    )
}

export default Home;