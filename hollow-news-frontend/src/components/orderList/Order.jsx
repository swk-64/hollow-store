import styles from "./Order.module.css";
import {Link} from "react-router-dom";

// Order has: o.id, o.customer_name, o.customer_lastname, o.delivery_address, o.created_at, o.order_total
export default function Order({ order }){

    return (
        <Link to={`/orders/${order.id}`}>
            <div
                key={order.id}
                className={styles.container}
            >
                    <p>{order.id}</p>
                    <p>{order.customer_name}</p>
                    <p>{order.customer_lastname}</p>
                    <p>{order.delivery_address}</p>
                    <p>{order.created_at}</p>
                    <p>${order.order_total}</p>

            </div>
        </Link>
    )
}