import React, {useContext} from "react";
import styles from "./CartItemList.module.css";
import CartItem from "./CartItem";
import {CartContext} from "../contexts/CartContext";

export default function CartItemList() {
    const { cartItems } = useContext(CartContext);

    // cartItem has: id, name, slug, category_id, price, description, image_url, quantity
    return (
        <div className={styles.itemList}>
            {cartItems.map((cartItem) => (
                <CartItem key={cartItem.id} cartItem={cartItem}/>
            ))}
        </div>
    );
}
