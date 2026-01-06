import React, {useContext} from "react";
import styles from "./ItemPriceBlock.module.css";
import {CartContext} from "../../contexts/CartContext";
import {TbPlus, TbMinus, TbTrash, TbShoppingCartPlus} from "react-icons/tb";


export default function ItemPriceBlock({ item }){
    const { addToCart, removeFromCart, isInCart, itemQuantity } = useContext(CartContext);

    return (
        <div
            className={styles.container}
        >
            <p className={styles.price}>
                ${item.price}
            </p>


            {isInCart(item.id) ? (
                <div className={styles.quantityRow}>
                    {/*remove button*/}
                    <button type="button"
                            className={styles.minusButton}
                            onClick={() => {
                                removeFromCart(item);
                            }}><TbMinus size={15}/></button>

                    <p className={styles.quantity}>
                        {itemQuantity(item.id)}
                    </p>
                    {/*add button*/}
                    <button type="button"
                            className={styles.plusButton}
                            onClick={() => {
                                addToCart(item);
                            }}><TbPlus size={15}/></button>

                </div>
            ) : (
                <div className={styles.quantityRow}>
                    <button type="button"
                            className={styles.addToCartButton}
                            onClick={() => {
                                addToCart(item);
                            }}><TbShoppingCartPlus size={20}/></button>
                </div>
            )}


        </div>
    )
}