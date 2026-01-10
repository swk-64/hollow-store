import React, {useState, useEffect, useContext} from "react";
import { useParams } from "react-router-dom";
import OrderItemsList from "../components/OrderItemsList/OrderItemsList";

import { get_order_items } from "../api";
import {AuthContext} from "../contexts/AuthContext.jsx";


export default function ViewOrder() {
    const [orderItems, setOrderItems] = useState(null);
    const { user, allowedActions } = useContext(AuthContext);
    const { id } = useParams();

    useEffect(() => {
        if (user && allowedActions.some(a => a.name === "view_self_orders"))
            get_order_items(id)
                .then(data => setOrderItems(data))
                .catch(err => console.error("Error loading orders:", err));
    }, [allowedActions, user, id]);

    return (
        <>
            {user && allowedActions.some(a => a.name === "view_self_orders") ? (
                <OrderItemsList orderItems={orderItems} />
            ) : (
                <p>Access Denied</p>
            )}
        </>
    );
}
