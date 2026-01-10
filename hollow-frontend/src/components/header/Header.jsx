import {Link} from "react-router-dom";
import hollow from "../../assets/hollow48.png";
import UserArea from "./UserArea.jsx";
import SearchBar from "./SearchBar";
import CartArea from "./CartArea";
import styles from "./Header.module.css";


export default function Header(){

    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <Link to={`/`} className={styles.logo}>
                    <img src={hollow} alt="Home" className="headerLogo"/>
                </Link>


                <div style={{ flex: "1 1 auto", margin: "0 20px" }}>
                    <SearchBar />
                </div>


                <div style={{ flex: "0 0 auto" }}>
                    <UserArea />
                </div>

                <div style={{ flex: "0 0 auto" }}>
                    <CartArea />
                </div>

            </nav>
        </header>
    )
}