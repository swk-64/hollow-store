import {useContext, useState} from "react";
import { useNavigate } from "react-router-dom";
import styles from "./CheckOut.module.css";
import CartItemList from "../CartItemList";
import {CartContext} from "../../contexts/CartContext";

export default function CheckOut(){
    const { isCartEmpty, total, itemsQuantity } = useContext(CartContext);
    const navigate = useNavigate();

    return (
        <>
            {isCartEmpty() ? (
                <div>
                    <p>Your cart is currently empty. Add some items to purchase</p>
                </div>
            ) : (
                <div>
                    <CartItemList/>
                    <div>
                        <p>{itemsQuantity} item(s), Total: ${total}</p>
                    </div>

                </div>
            )}
        </>
        // <div className={styles.cartMenu}>
        //     HEEEEY!!
        //     {/*<CartItemList/>*/}
        //     {/*<div className={styles.cartMenuBottomBar}>*/}
        //     {/*    <p>{itemsQuantity} item(s), Total: ${total}</p>*/}
        //     {/*    <button*/}
        //     {/*        onClick={() =>  navigate("/checkout")}*/}
        //     {/*        className={styles.checkOutBtn}*/}
        //     {/*    >Check out</button>*/}
        //     {/*</div>*/}
        // </div>
    );

}