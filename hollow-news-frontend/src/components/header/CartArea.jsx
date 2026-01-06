import {useContext, useState} from "react";
import styles from "./CartArea.module.css";
import { TbShoppingCart } from "react-icons/tb";
import CartItemList from "../CartItemList.jsx";
import {CartContext} from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";


export default function CartArea(){

    const [showCart, setShowCart] = useState(false);
    const { isCartEmpty, total, itemsQuantity } = useContext(CartContext);
    const navigate = useNavigate();

    return (
        <div className={styles.headerCartElement}>
            <button
                onClick={() => setShowCart(!showCart)}
                className={styles.headerCartButton}
            ><TbShoppingCart size={45}/></button>

            {showCart && (isCartEmpty() ? (
                <div className={styles.cartMenu}>
                    <p>Your cart is currently empty. Add some items to purchase</p>
                </div>
            ) : (
                <div className={styles.cartMenu}>
                    <CartItemList/>
                    <div className={styles.cartMenuBottomBar}>
                        <p>{itemsQuantity} item(s), Total: ${total}</p>
                        <button
                            onClick={() =>  navigate("/checkout")}
                            className={styles.checkOutBtn}
                        >Check out</button>
                    </div>

                </div>
            ))}

        </div>
    )

}