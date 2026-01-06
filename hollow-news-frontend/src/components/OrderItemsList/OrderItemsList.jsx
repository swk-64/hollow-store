import React from "react";
import styles from "./OrderItemsList.module.css";
import OrderItem from "./OrderItem.jsx";

export default function OrderItemsList({ orderItems })  {

    // cartItem has: id, name, slug, category_id, price, description, image_url, quantity
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <p>Item name</p>
                <p>Item (price x quantity)</p>
                <p>Item total</p>
            </div>
            { orderItems && orderItems.length > 0 ? (
                <div className={styles.orderItemsList}>
                    {orderItems.map((orderItem) => (
                        <OrderItem key={orderItem.item_id} orderItem={orderItem}/>
                    ))}
                </div>
            ) : (
                <p>There are no items yet</p>
            )}
        </div>
    );
}
