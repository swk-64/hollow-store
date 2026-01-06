import React, {useContext} from "react";
import styles from "./Item.module.css";
import {Link} from "react-router-dom";
import {CartContext} from "../contexts/CartContext";
import { TbShoppingCartPlus, TbTrash } from "react-icons/tb";

const IMAGE_BASE_URL = "http://localhost:5000/images/";


export default function Item({ item }){
    const { addToCart, removeFromCart, isInCart } = useContext(CartContext);

    return (
        <>
            <div
                key={item.id}
                className={styles.container}
            >
                <Link
                    key={item.id}
                    to={`/items/${item.slug}`}
                    className={styles.link}
                >
                    <div>
                        <img
                            src={IMAGE_BASE_URL+ item.image_url}
                            alt={item.name}
                            className={styles.image}
                        />
                        <h3>{item.name}</h3>
                    </div>

                </Link>
                <div
                    className={styles.buyRow}
                >
                    <p className={styles.price}>
                        ${item.price}
                    </p>
                    {isInCart(item.id) ? (
                    <button type="button"
                            className={styles.removeFromCartButton}
                            onClick={() => {
                                removeFromCart(item);
                            }}><TbTrash size={20}/></button>
                    ) : (
                        <button type="button"
                                className={styles.addToCartButton}
                                onClick={() => {
                                    addToCart(item);
                                }}><TbShoppingCartPlus size={20}/></button>
                    )}
                </div>
            </div>
        </>
    )
}