import React, {useState, useEffect, useContext, use} from "react";

import { AuthContext } from "../contexts/AuthContext"
import {useNavigate} from "react-router-dom";

export default function CreateArticleForm() {
    const { login } = useContext(AuthContext);

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    // const [birth_date, setBirthDate] = useState([]);



    const handleSubmit = async (e) => {
        e.preventDefault();

        const newUser = { username, email, password };

        try {
            const res = await fetch("http://localhost:5000/api/user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newUser),
            });

            if (!res.ok) throw new Error("Registration failed.");

            const data = await res.json();

            console.log("Registered successful:", data);

            login(username, password);

            navigate("/")
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    {/*<label>Username:</label>*/}
                    <input
                        type="text"
                        value={username}
                        placeholder="Username"
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div>
                    {/*<label>Email:</label>*/}
                    <input
                        type="text"
                        value={email}
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    {/*<label>Password:</label>*/}
                    <input
                        type="password"
                        value={password}
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Sign up</button>
            </form>
        </div>
    );
}
