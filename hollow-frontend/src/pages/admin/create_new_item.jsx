import React, { useState, useEffect, useContext } from "react";

import { AuthContext } from "../../contexts/AuthContext";

import { get_categories, create_item } from "../../api";


export default function CreateNewItem() {
    const { user, allowedActions } = useContext(AuthContext);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [categoryID, setCategoryID] = useState("");
    const [price, setPrice] = useState(null);
    const [imageURL, setImageURL] = useState("");
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        if (user && allowedActions.some(a => a.name === "add_new_item"))
            get_categories()
            .then(data => setCategories(data))
            .catch(err => console.error("Error loading categories:", err));
    }, [allowedActions, user]);



    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const newItem = { name, category_id: categoryID, price, description, image_url: imageURL };
            const data = await create_item(newItem);
            console.log("Item created:", data);
            window.location.reload();
        } catch (err) {
            console.error(err);
        }
    };

    const CreateItemArea = user && allowedActions.some(a => a.name === "add_new_item") ? (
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
                        <textarea
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Image URL:</label>
                        <textarea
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

                    <button type="submit">Create Item</button>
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
