import React from "react";
import styles from "./ItemView.module.css";
import ItemPriceBlock from "./ItemPriceBlock.jsx";
import AdminInterface from "./AdminInterface";

const IMAGE_BASE_URL = "http://localhost:5000/images/";


export default function ItemView({ item }){

    return (
        <>
            <div className={styles.itemPath}>
                <p>{item.category_name}/{item.name}</p>
            </div>
            <div className={styles.container}>
                <img
                    src={IMAGE_BASE_URL + item.image_url}
                    alt={item.name}
                    className={styles.image}
                />
                <div className={styles.itemInfoBlock}>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemDescription}>{item.description}</p>
                </div>
                <ItemPriceBlock item={item}/>
            </div>
        </>

    )
}