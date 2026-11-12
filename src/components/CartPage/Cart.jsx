import { useOutletContext } from "react-router";

function Cart() {
    const [itemsInCart, setItemsInCart] = useOutletContext();

    return (
        <main>
            <h1>Shopping Cart</h1>
            {itemsInCart && 
                Object.values(itemsInCart).map(item => (
                    <div key={item.id}>
                        {item.title}
                        {item.numItems}
                    </div>
                ))
            }
        </main>
    )
}

export default Cart;