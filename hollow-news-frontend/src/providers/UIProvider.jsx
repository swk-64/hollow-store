import { useState } from "react";
import { UIContext } from "../contexts/UIContext.jsx";


export function UIProvider({ children }) {
    const [pageTitle, setPageTitle] = useState("None");

    return (
        <UIContext.Provider value={{ pageTitle, setPageTitle }}>
            {children}
        </UIContext.Provider>
    );
}