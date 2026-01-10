import React, {useContext} from "react";
import styles from "./OrderList.module.css";
import Order from "./Order.jsx";

export default function OrderList( {orders})  {

    // cartItem has: id, name, slug, category_id, price, description, image_url, quantity
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <p>id</p>
                <p>Customer Name</p>
                <p>Customer Lastname</p>
                <p>Delivery Address</p>
                <p>Created At</p>
                <p>Total</p>
            </div>
            { orders && orders.length > 0 ? (
                <div className={styles.orderList}>
                    {orders.map((order) => (
                        <Order key={order.id} order={order}/>
                    ))}
                </div>
            ) : (
                <p>There are no orders yet</p>
            )}
        </div>
    );
}
