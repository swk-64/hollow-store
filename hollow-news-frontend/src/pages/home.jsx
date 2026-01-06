import React, { useEffect, useState, useContext } from "react";
import { get_items } from "../api";
import ItemList from "../components/ItemList";

import { UIContext } from "../contexts/UIContext";

export default function HomePage() {
    const {setPageTitle} = useContext(UIContext);

    const [items, setItems] = useState([]);

    useEffect(() => {
        setPageTitle("Home Page");

        get_items()
            .then(res => setItems(res))
            .catch(err => console.error("Error loading items:", err));
    }, []);

    return (
        <div>
            <ItemList items={items}/>
        </div>
    );
}
