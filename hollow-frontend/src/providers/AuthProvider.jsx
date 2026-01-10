import {useState, useEffect} from "react";
import { AuthContext } from "../contexts/AuthContext";
import {fetchUser, apiFetch} from "../api.js";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [allowedActions, setAllowedActions] = useState([]);


    useEffect(() => {
        fetchUser()
            .then((res) => {setUser(res.user); setAllowedActions(res.actions);})
            .catch(err => console.error("Error checking user:", err));
    }, []);


    const login = async (username, password) => {
        const res = await apiFetch("token", {
            method: "POST",
            body: JSON.stringify({username, password})
        })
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
        <AuthContext.Provider value={{user, login, logout, allowedActions}}>
            {children}
        </AuthContext.Provider>
    );
}