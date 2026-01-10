import React, { useState, useEffect, useContext } from "react";

import { UIContext } from "../contexts/UIContext"
import {get_user_data, change_user_data, change_user_password} from "../api.js";
import {AuthContext} from "../contexts/AuthContext.jsx";

export default function ChangeUserData() {
    const { allowedActions, user } = useContext(AuthContext);

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [lastname, setLastname] = useState("");
    const [defaultDeliveryAddress, setDefaultDeliveryAddress] = useState("");
    const [createdAt, setCreatedAt] = useState("");

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    // const [birth_date, setBirthDate] = useState([]);

    useEffect(() => {
        if (user && allowedActions.some(a => a.name === "change_account_data"))
        get_user_data(user.id)
            .then(data => {
                setUsername(data.username);
                setEmail(data.email);
                setName(data.name);
                setLastname(data.lastname);
                setDefaultDeliveryAddress(data.default_delivery_address);
                setCreatedAt(data.created_at);})
            .catch(err => console.error("Error loading user data:", err));
    }, [allowedActions, user]);


    const handleChangeUserDataSubmit = async (e) => {
        e.preventDefault();

        const updatedUserData = { username, email, name, lastname, default_delivery_address: defaultDeliveryAddress };

        await change_user_data(user.id, updatedUserData);
    };

    const handleChangeUserPasswordSubmit = async (e) => {
        e.preventDefault();

        const passwords = { current_password: oldPassword, new_password: newPassword };

        await change_user_password(user.id, passwords);
    };

    return (
        <>
            {user && allowedActions.some(a => a.name === "change_account_data") ? (
                <div>
                    <form onSubmit={handleChangeUserDataSubmit}>
                        <div>
                            <label>Username:</label>
                            <input
                                type="text"
                                value={username}
                                placeholder="Username"
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label>Email:</label>
                            <input
                                type="text"
                                value={email}
                                placeholder="Email"
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label>Name:</label>
                            <input
                                type="text"
                                value={name}
                                placeholder="Name"
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label>Lastname:</label>
                            <input
                                type="text"
                                value={lastname}
                                placeholder="Lastname"
                                onChange={(e) => setLastname(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label>Delivery Address:</label>
                            <input
                                type="text"
                                value={defaultDeliveryAddress}
                                placeholder="Delivery Adderss"
                                onChange={(e) => setDefaultDeliveryAddress(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label>Created At:</label>
                            <input
                                type="text"
                                value={createdAt.split('T')[0]}
                                disabled
                            />
                        </div>
                        <button type="submit">Change User Data</button>
                    </form>
                    <form onSubmit={handleChangeUserPasswordSubmit}>
                        <div>
                            <label>Current Password:</label>
                            <input
                                type="password"
                                value={oldPassword}
                                placeholder="Current Password"
                                onChange={(e) => setOldPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label>New Password:</label>
                            <input
                                type="password"
                                value={newPassword}
                                placeholder="New Password"
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit">Change Password</button>
                    </form>
                </div>
            ) : (<p>Access Denied</p>)}
        </>
    );
}
