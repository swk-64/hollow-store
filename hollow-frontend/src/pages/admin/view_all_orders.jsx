import React, {useState, useEffect, useContext} from "react";
import OrderList from "../../components/OrderList/OrderList";

import { get_all_orders } from "../../api";
import {AuthContext} from "../../contexts/AuthContext.jsx";


export default function ViewAllOrders() {
    const [orders, setOrders] = useState(null);

    const { user, allowedActions } = useContext(AuthContext);

    useEffect(() => {
        if (user && allowedActions.some(a => a.name === "view_all_orders"))
            get_all_orders()
            .then(data => {setOrders(data)})
            .catch(err => {console.error("Error loading orders:", err)});
    }, [allowedActions, user]);

    return (
        <>
            {user && allowedActions.some(a => a.name === "view_all_orders") ? (
                <OrderList orders={orders} />
            ) : (
                <p>Access Denied</p>
            )}
        </>
    );
}
