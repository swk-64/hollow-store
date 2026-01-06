import React, {useState, useEffect, useContext} from "react";
import OrderList from "../components/OrderList/OrderList";

import { get_user_orders } from "../api";
import {AuthContext} from "../contexts/AuthContext.jsx";


export default function ViewUserOrders() {
    const [orders, setOrders] = useState(null);
    const { user, allowedActions } = useContext(AuthContext);

    useEffect(() => {
        if (user && allowedActions.some(a => a.name === "view_self_orders"))
            get_user_orders(user.id)
            .then(data => setOrders(data))
            .catch(err => console.error("Error loading orders:", err));
    }, [allowedActions, user]);

    return (
        <>
            {user && allowedActions.some(a => a.name === "view_self_orders") ? (
                <OrderList orders={orders} />
            ) : (
                <p>Access Denied</p>
            )}
        </>
    );
}
