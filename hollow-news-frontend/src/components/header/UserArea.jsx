import {Link} from "react-router-dom";
import React, {useContext, useState} from "react";
import {AuthContext} from "../../contexts/AuthContext.jsx";
import styles from "./UserArea.module.css";
import { TbUserCircle } from "react-icons/tb";
import {CartContext} from "../../contexts/CartContext.jsx";
import CartItem from "../CartItem.jsx";

export default function UserArea(){
    const { user, login, logout, allowedActions } = useContext(AuthContext);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [showUserMenu, setShowUserMenu] = useState(false);

    // const { cartItems } = useContext(CartContext);

    return (
        <div className={styles.headerAuthElement}>
            <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className={styles.headerAuthButton}
            ><TbUserCircle size={45}/></button>

            {showUserMenu && (user ? (
                <div className={styles.headerAuthForm} onSubmit={(e) => e.preventDefault()}>
                    <p>Hello, {user.username}</p>
                    <div className={styles.actionsList}>
                        {allowedActions && allowedActions.some(a => a.name === "add_new_item") ? (
                            <Link to={`/items/new`}>Add New Item</Link>
                        ) : null
                        }
                        {allowedActions && allowedActions.some(a => a.name === "view_all_orders") ? (
                                <Link to="/orders">View All Orders</Link>
                            ) : null
                        }
                        {allowedActions && allowedActions.some(a => a.name === "view_self_orders") ? (
                            <Link to={`/user/orders`}>View Orders</Link>
                        ) : null
                        }
                        {allowedActions && allowedActions.some(a => a.name === "change_account_data") ? (
                            <Link to={`/user/change`}>Update Account Data</Link>
                        ) : null
                        }
                    </div>
                    <button type="button" onClick={() => logout()}>Logout</button>
                </div>
            ) : (
                <form className={styles.headerAuthForm} onSubmit={(e) => e.preventDefault()}>
                    <input type="text"
                           autoComplete="username"
                           value={username}
                           onChange={(e) => {
                               setUsername(e.target.value)
                           }}
                           placeholder="Username"/>

                    <input type="password"
                           value={password}
                           autoComplete="current-password"
                           onChange={(e) => {
                               setPassword(e.target.value)
                           }}
                           placeholder="Password"/>

                    <div className={styles.authButtons}>
                        <button type="button" className={styles.loginBtn} onClick={() => login(username, password)}>Login</button>
                        <p id="orText">Or</p>
                        <Link to={`/register`} className={styles.registerBtn}>Register</Link>
                    </div>
                </form>
            ))}
        </div>
    )
}