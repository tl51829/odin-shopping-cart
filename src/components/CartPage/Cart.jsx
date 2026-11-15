import { useOutletContext } from "react-router";
import styles from './Cart.module.css';

function Cart() {
    const [itemsInCart, setItemsInCart] = useOutletContext();

    function handleIncreaseItemsInCart(id) {
        const currentItem = {...itemsInCart[id]};
        currentItem.numItems++;
        setItemsInCart(prev => ({
            ...prev,
            [id]: currentItem
        }));
    }

    function handleDecreaseItemsInCart(id) {
        const currentItem = {...itemsInCart[id]};
        if (currentItem.numItems === 1) {
            const currentItemsInCart = {...itemsInCart};
            delete currentItemsInCart[id];
            setItemsInCart(currentItemsInCart);
        } else {
            currentItem.numItems--;
            setItemsInCart(prev => ({
                ...prev,
                [id]: currentItem
            }));
        }
    }

    return (
        <main className={styles.main}>
            <h1 className={styles.heading}>Shopping Cart</h1>
            {itemsInCart && 
                Object.values(itemsInCart).map(item => (
                    <div key={item.id} className={styles.card}>
                        <div className={styles.info}>
                            <span className={styles.title}>{item.title}</span>
                            <div className={styles.spinbutton}>
                                <button onClick={() => handleDecreaseItemsInCart(item.id)} className={styles.spinbuttonButton} aria-label={`Decrease Quantity for ${item.title}`}>−</button>
                                <span className={styles.spinbuttonText} aria-label={`Quantity for ${item.title}`}>{item.numItems}</span>
                                <button onClick={() => handleIncreaseItemsInCart(item.id)} className={styles.spinbuttonButton} aria-label={`Increase Quantity for ${item.title}`}>+</button>
                            </div>
                        </div>
                        <span className={styles.price}>${item.price * item.numItems}</span>
                    </div>
                ))
            }
        </main>
    )
}

export default Cart;