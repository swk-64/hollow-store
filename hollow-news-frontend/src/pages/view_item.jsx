import React, { useContext, useState } from "react";
import { create_review } from "../api";
import { useLoaderData } from "react-router-dom";

import { AuthContext } from "../contexts/AuthContext";
// import { UIContext } from "../contexts/UIContext";
import ItemView from "../components/ItemView/ItemView.jsx";
import AdminInterface from "../components/ItemView/AdminInterface.jsx";

export default function ViewArticlePage() {
    const { user } = useContext(AuthContext);

    const { item, reviews } = useLoaderData();

    const [review, setReview] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newReview = { review };

        try {
            const data = await create_review(item.id, newReview);
            console.log(data);
            window.location.reload();

        } catch (err) {
            console.error(err);
        }
    };

    const CreateReviewArea = user ? (
        <>
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Leave Review</button>
            </form>
        </>
    ) : (
        <><p>Log in to leave a review</p></>
    )

    return (
        <>
            <AdminInterface item={item} />
            <ItemView item={item} />
            <h2>Leave a review</h2>
            <div id="reviewArea">{CreateReviewArea}</div>
            <h2>Reviews</h2>
            <ul>
                {reviews.map(r => (
                    <li key={r.id}>
                        {r.contents} <p> — <strong>{r.username}</strong> at <strong>{r.created_at}</strong></p>
                    </li>
                ))}
            </ul>
        </>
    );
}