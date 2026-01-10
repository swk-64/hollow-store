import CheckOut from "../components/checkOut/CheckOut";
import {get_user_data, check_out} from "../api.js";
import React, {useContext, useEffect, useState} from "react";
import {CartContext} from "../contexts/CartContext.jsx";

export default function CheckOutPage() {

    const [name, setName] = useState("");
    const [lastname, setLastname] = useState("");
    const [deliveryAddress, setDeliveryAddress] = useState("");

    const {total, cartItems, clearCart} = useContext(CartContext);

    useEffect(() => {

        get_user_data()
            .then(data => {
                setName(data.name);
                setLastname(data.lastname);
                setDeliveryAddress(data.default_delivery_address);
            })
            .catch(err => console.error("Error loading user data:", err));
    }, []);

    const makeOrder = async (e) => {
        e.preventDefault();

        const order = {name, lastname, delivery_address: deliveryAddress, total};
        const items = cartItems.map(({id, name, quantity, price}) => ({id, name, quantity, price,}));

        await check_out(order, items);

        clearCart();
    };

    return (
        <div>
            <CheckOut/>
            <form onSubmit={makeOrder}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        placeholder="Name"
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Lastname:</label>
                    <input
                        type="text"
                        value={lastname}
                        placeholder="Lastname"
                        onChange={(e) => setLastname(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Delivery Address:</label>
                    <input
                        type="text"
                        value={deliveryAddress}
                        placeholder="Delivery Adderss"
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Check out</button>
            </form>
        </div>
    );

}