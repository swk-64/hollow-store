import styles from "./OrderItem.module.css";

export default function OrderItem({ orderItem }){

    return (
        <div
            className={styles.container}
        >
            <p>{orderItem.item_name}</p>
            <p>${orderItem.item_price}x{orderItem.item_quantity}</p>
            <p>${orderItem.item_total}</p>

        </div>
    )
}