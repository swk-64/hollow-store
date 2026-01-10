import React from "react";
import styles from "./ItemList.module.css";
import Item from "./Item.jsx";

export default function ItemList({ items }) {
    // const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);

    // Item has: id, name, slug, category_id, price, description, image_url
    return (
        <div className={styles.itemList}>
            {items.map((item) => (
                <Item key={item.id} item={item}/>
            ))}
        </div>
    );
}
