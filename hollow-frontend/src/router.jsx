import { createBrowserRouter } from "react-router-dom";

import { itemLoader } from "./loaders/ItemLoader"


import RegistrationPage from "./pages/registration";
import HomePage from "./pages/home";
import ViewItemPage from "./pages/view_item";
import CreateNewItem from "./pages/admin/create_new_item";
import ViewAllOrders from "./pages/admin/view_all_orders";
import ViewUserOrders from "./pages/view_user_orders";
import CheckOutPage from "./pages/check_out";
import App from "./App";
import ChangeUserData from "./pages/change_user_data";
import ModifyItem from "./pages/admin/modify_item.jsx";
import ViewOrder from "./pages/view_order";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/items/id/:id",
                element: <ViewItemPage />,
                loader: itemLoader
            },
            {
                path: "/items/:slug",
                element: <ViewItemPage />,
                loader: itemLoader
            },
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "/register",
                element: <RegistrationPage />
            },
            {
                path: "/items/new",
                element: <CreateNewItem />
            },
            {
                path: "/orders",
                element: <ViewAllOrders />
            },
            {
                path: "/user/orders",
                element: <ViewUserOrders />
            },
            {
                path: "/user/change",
                element: <ChangeUserData />
            },
            {
                path: "/checkout",
                element: <CheckOutPage />
            },
            {
                path: "/items/:slug/modify",
                element: <ModifyItem />,
                loader: itemLoader
            },
            {
                path: "/orders/:id",
                element: <ViewOrder />
            },
        ],
    },
]);
export default router;