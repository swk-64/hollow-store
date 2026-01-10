import React, {useContext} from "react";
import {Link, useNavigate} from "react-router-dom";
import styles from "./AdminInterface.module.css";
import {AuthContext} from "../../contexts/AuthContext.jsx";
import {remove_item} from "../../api";

export default function AdminInterface({ item }){
    const { allowedActions } = useContext(AuthContext);
    const navigate = useNavigate();


    return (
        <div className={styles.adminPanel}>
            {allowedActions && allowedActions.some(a => a.name === "modify_item") ? (
                <Link to={`/items/${item.slug}/modify`}>Modify Item</Link>
            ) : null}
            {allowedActions && allowedActions.some(a => a.name === "remove_item") ? (
                <button onClick={() => {remove_item(item.id); navigate("/");}}>Remove Item</button>
            ) : null}
        </div>

    )
}