import { useState } from "react";
import styles from "./SearchBar.module.css";
import {LuSearch, LuChevronDown} from "react-icons/lu";

export default function SearchBar() {
    const [showCategories, setShowCategories] = useState(false);

    return (
        <div className={styles.searchElement}>
            <div className={styles.searchBar}>
                <button
                    onClick={() => setShowCategories(!showCategories)}
                    className={styles.categoriesButton}
                ><LuChevronDown size={20}/></button>

                <input
                    type="text"
                    placeholder="Search..."
                    className={styles.inputBar}
                />
                <button className={styles.searchButton}><LuSearch size={20}/></button>
            </div>
            {showCategories && (
                <div className={styles.categoriesMenu}>
                    <ul className={styles.categoriesMenuItem}>
                        <li>Electronics</li>
                        <li>Books</li>
                        <li>Clothing</li>
                    </ul>
                </div>
            )}
        </div>
    );
}
