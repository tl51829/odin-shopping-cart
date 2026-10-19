import App from "./App";
import Home from "./components/HomePage/Home";
import Shop from "./components/ShopPage/Shop";
import Cart from "./components/CartPage/Cart";

const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Home /> },
            { path: "home", element: <Home /> },
            { path: "shop", element: <Shop /> },
            { path: "cart", element: <Cart /> }
        ]
    },
]

export default routes;