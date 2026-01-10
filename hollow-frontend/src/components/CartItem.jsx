import React, {useContext} from "react";
import styles from "./CartItem.module.css";
import {Link} from "react-router-dom";
import {CartContext} from "../contexts/CartContext";
import { TbPlus, TbMinus } from "react-icons/tb";

const IMAGE_BASE_URL = `${import.meta.env.VITE_API_HOST}/images/`;



export default function CartItem({ cartItem }){
    const { addToCart, removeFromCart } = useContext(CartContext);

    return (
            <div
                key={cartItem.id}
                className={styles.container}
            >
                <Link
                    key={cartItem.id}
                    to={`/items/${cartItem.slug}`}
                    className={styles.link}
                >
                    <div className={styles.itemData}>
                        <img
                            src={IMAGE_BASE_URL + cartItem.image_url}
                            alt={cartItem.name}
                            className={styles.image}
                        />
                        <h3>{cartItem.name}</h3>
                    </div>
                </Link>

                <p className={styles.price}>
                    ${cartItem.price} x {cartItem.quantity}
                </p>
                <div className={styles.quantityRow}>
                    {/*remove button*/}
                    <button type="button"
                            className={styles.minusButton}
                            onClick={() => {
                                removeFromCart(cartItem);
                            }}><TbMinus size={15}/></button>

                    <p className={styles.quantity}>
                        {cartItem.quantity}
                    </p>
                    {/*add button*/}
                    <button type="button"
                            className={styles.plusButton}
                            onClick={() => {
                                addToCart(cartItem);
                            }}><TbPlus size={15}/></button>

                </div>

            </div>
    )
}