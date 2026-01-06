import React, { useState, useEffect, useContext } from "react";
// import { Link } from "react-router-dom";

import { AuthContext } from "../../contexts/AuthContext";
import { UIContext } from "../../contexts/UIContext";

import { get_categories, update_item, get_item_id_by_slug } from "../../api";
import {useLoaderData, useNavigate} from "react-router-dom";


export default function ModifyItem() {

    const { item } = useLoaderData();
    const navigate = useNavigate();
    const { user, allowedActions } = useContext(AuthContext);

    const [name, setName] = useState(item.name);
    const [description, setDescription] = useState(item.description);
    const [categoryID, setCategoryID] = useState(item.category_id);
    const [price, setPrice] = useState(item.price);
    const [imageURL, setImageURL] = useState(item.image_url);
    const [categories, setCategories] = useState([]);


    useEffect(() => {
        if (user && allowedActions.some(a => a.name === "modify_item"))
            get_categories()
                .then(data => setCategories(data))
                .catch(err => console.error("Error loading categories:", err));
    }, [allowedActions, user]);



    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await get_item_id_by_slug(item.slug);
            const updatedItem = { name, category_id: categoryID, price, description, image_url: imageURL };

            const data = await update_item(res.id, updatedItem);
            console.log("Item updated:", data);
            navigate("/items/id/" + item.id);
        } catch (err) {
            console.error(err);
        }
    };

    const CreateItemArea = user && allowedActions.some(a => a.name === "modify_item") ? (
        <>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Description:</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Price, $:</label>
                    <input
                        type="text"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Image URL:</label>
                    <input
                        type="text"
                        value={imageURL}
                        onChange={(e) => setImageURL(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Category:</label>
                    <select
                        value={categoryID}
                        onChange={(e) => setCategoryID(e.target.value)}
                        required
                    >
                        <option value="">-- Select Category --</option>
                        {categories.map(c => (
                            <option key={c.id} value={c.id}>{c.category_name}</option>
                        ))}
                    </select>
                </div>

                <button type="submit">Modify Item</button>
            </form>
        </>
    ) : (
        <p>Access Denied</p>
    )

    return (
        <>
            <div id="CreateItemArea">{CreateItemArea}</div>
        </>
    );
}
