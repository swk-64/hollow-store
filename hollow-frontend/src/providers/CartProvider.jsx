import React, { useState } from "react";
import { CartContext } from "../contexts/CartContext";

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [itemsQuantity, setItemsQuantity] = useState(0);

    // Item has: id, name, slug, category_id, price, description, image_url
    const addToCart = (current) => {
        setTotal(total + current.price);
        setItemsQuantity(itemsQuantity + 1);
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === current.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === current.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...current, quantity: 1 }];
        });
    };

    // const removeFromCart = (id) => {
    //     setCartItems((prev) => prev.filter((item) => item.id !== id));
    // };

    const removeFromCart = (current) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === current.id);

            if (!existing) {
                return prev; // nothing to do if item not found
            }
            setTotal(total - current.price);
            setItemsQuantity(itemsQuantity - 1);
            if (existing.quantity > 1) {
                // reduce quantity by 1
                return prev.map((item) =>
                    item.id === current.id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }

            // if quantity === 1, remove item completely
            return prev.filter((item) => item.id !== current.id);
        });
    };


    const clearCart = () => {
        setCartItems([]);
        setTotal(0);
        setItemsQuantity(0);
    };

    const isInCart = (id) => cartItems.some((item) => item.id === id);

    const itemQuantity = (id) => (cartItems.find((item) => item.id === id).quantity);

    const isCartEmpty = () => cartItems.length === 0;

    // const itemsQuantity = () => cartItems.length;

    return (
        <CartContext.Provider value={{ cartItems, total, itemsQuantity, addToCart, removeFromCart, clearCart, isInCart, isCartEmpty, itemQuantity }}>
            {children}
        </CartContext.Provider>
    );
}
