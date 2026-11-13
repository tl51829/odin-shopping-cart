import { useOutletContext } from "react-router";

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
        <main>
            <h1>Shopping Cart</h1>
            {itemsInCart && 
                Object.values(itemsInCart).map(item => (
                    <div key={item.id}>
                        <div>
                            <span>{item.title}</span>
                            <span>${item.price * item.numItems}</span>
                        </div>
                        <div>
                            <button onClick={() => handleDecreaseItemsInCart(item.id)}>-</button>
                            <span>{item.numItems}</span>
                            <button onClick={() => handleIncreaseItemsInCart(item.id)}>+</button>
                        </div>
                    </div>
                ))
            }
        </main>
    )
}

export default Cart;