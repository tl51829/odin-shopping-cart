import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import styles from './Shop.module.css';
import star from '../../assets/star.svg';

const getRequestWithNativeFetch = async (
    url,
    signal = null
) => {
    const response = await fetch(url, { signal });

    if (!response.ok) {
        throw new Error(`HTTP error: Status ${response.status}`);
    }

    return response.json();
}

function Shop() {
    const [itemsInCart, setItemsInCart] = useOutletContext();
    const [data, setData] = useState(null);
    const tempObject = {}
    Object.values(itemsInCart).forEach(item => tempObject[item.id] = item.numItems);
    const [tempItems, setTempItems] = useState(tempObject);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    function handleChangeTempItems(e, id) {
        if (e.target.value === "0") {
            const currentTempItems = {...tempItems};
            delete currentTempItems[id];
            setTempItems(currentTempItems);
        } else {
            setTempItems(prev => ({
                ...prev,
                [id]: Number(e.target.value)
            }));
        }
    }

    function handleChangeItemsInCart(id) {
        if (!tempItems?.[id]) {
            const currentItemsInCart = {...itemsInCart};
            delete currentItemsInCart[id];
            setItemsInCart(currentItemsInCart);
        } else {
            const item = {
                ...data[id],
                numItems: tempItems?.[id]
            }
            setItemsInCart(prev => ({
                ...prev,
                [id]: item
            }));
        }
    }

    useEffect(() => {
        const fetchDataForPosts = async () => {
            try {
                const postData = await getRequestWithNativeFetch(
                    'https://fakestoreapi.com/products'
                );

                const objectData = {};
                postData.forEach(item => objectData[item.id] = item);

                setData(objectData);
                setError(null);
            } catch (err) {
                setError(err.message);
                setData(null);
            } finally {
                setLoading(false);
            }
        }

        fetchDataForPosts();
    }, [setData]);

    return (
        <main className={styles.cards}>
            {loading && <div>Loading...</div>}
            {error && <div>{error}</div>}
            {data &&
                Object.values(data).map(item => (
                    <div key={item.id} className={styles.card}>
                        <div className={styles.imageBox}>
                            <img src={item.image} alt="" />
                        </div>
                        <h1>{item.title}</h1>
                        <h2>{item.category}</h2>
                        <div className={styles.rating}>
                            <p>{item.rating.rate}</p>
                            <img src={star} alt="rating star out of 5" className={styles.starImg} /> 
                            <p>({item.rating.count})</p>
                        </div>
                        <p className={styles.price}>${item.price}</p>
                        <div className={styles.addToCart}>
                            <input type="number" min="0" 
                                value={item.id in tempItems ? tempItems[item.id] : 0} 
                                onChange={e => handleChangeTempItems(e, item.id)}
                                aria-label={`Quantity for ${item.title}`} />
                            <button onClick={() => handleChangeItemsInCart(item.id)}>Add To Cart</button>
                        </div>
                    </div>
                ))
            }
        </main>
    )
}

export default Shop;