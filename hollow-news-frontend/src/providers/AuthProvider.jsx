import {useState, useEffect} from "react";
import { AuthContext } from "../contexts/AuthContext";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [allowedActions, setAllowedActions] = useState([]);

    const fetchUser = async () => {
        const accessToken = localStorage.getItem('accessToken');
        let user = null;
        let actions = null;

        if (accessToken) {
            const res_user = await fetch("http://localhost:5000/api/token/", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`
                }

            });
            if (!res_user.ok) {
                return { user, actions };
            }

            user = await res_user.json();

            const res_actions = await fetch(`http://localhost:5000/api/user/${user.id}/allowed_actions`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`
                }
            });

            if (res_actions.ok) {
                const json = await res_actions.json();
                actions = json.actions;
            }
        }
        return { user, actions };
    }

    useEffect(() => {
        fetchUser()
            .then((res) => {setUser(res.user); setAllowedActions(res.actions);})
            .catch(err => console.error("Error checking user:", err));
    }, []);


    const login = async (username, password) => {
        const res = await fetch("http://localhost:5000/api/token", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({username, password})
        });
        let data = await res.json();
        if (res.ok) {
            localStorage.setItem("accessToken", data.accessToken);
            localStorage.setItem("refreshToken", data.refreshToken);
            data = await fetchUser();
            setUser(data.user);
            setAllowedActions(data.actions);
        } else {
            alert(data.error)
        }
    }

    const logout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        setUser(null);
    }
    return (
        <AuthContext.Provider value={{user, login, logout, fetchUser, allowedActions}}>
            {children}
        </AuthContext.Provider>
    );
}