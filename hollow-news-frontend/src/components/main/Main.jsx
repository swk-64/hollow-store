import {Outlet} from "react-router-dom";
import React, {useContext} from "react";
import {UIContext} from "../../contexts/UIContext.jsx";
import styles from "./Main.module.css";

export default function Main(){
    return(
        <main className={styles.main}>
            <Outlet />
            <div className={styles.credits}>
                <p>Thanks to <a href="https://github.com/ElijahGgnore" target="_blank">Elijah</a> for the catulator 3d model</p>
            </div>
        </main>
    )
}