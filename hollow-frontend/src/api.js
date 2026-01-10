const API_URL = import.meta.env.VITE_API_HOST + "/api";


export async function get_items() {
    const res = await apiFetch("items", {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching articles: ${res.status}`);
    }
    return res.json();
}

export async function get_item_reviews(item_id) {
    const res = await apiFetch(`items/id/${item_id}/reviews`, {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching items: ${res.status}`);
    }
    return res.json();
}

export async function get_categories() {
    const res = await apiFetch("categories", {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching categories: ${res.status}`);
    }
    return res.json();
}

export async function get_all_orders() {
    const res = await apiFetch("orders", {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching all orders: ${res.status}`);
    }
    return res.json();
}

export async function get_user_orders(user_id) {
    const res = await apiFetch(`user/${user_id}/orders`, {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching user orders: ${res.status}`);
    }
    return res.json();
}

export async function get_order_items(order_id) {
    const res = await apiFetch(`orders/${order_id}`, {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching user orders: ${res.status}`);
    }
    return res.json();
}

export async function get_user_data(user_id) {
    const res = await apiFetch(`user/${user_id}`, {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching user data: ${res.status}`);
    }
    return res.json();
}

export async function get_item_by_id(item_id) {
    const res = await apiFetch(`items/id/${item_id}`, {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching: ${res.status}`);
    }
    return res.json();
}

export async function create_item(newItem) {
    const res = await apiFetch("items", {method: "POST", body: JSON.stringify(newItem)});
    if (!res.ok) {
        throw new Error(`Error creating article: ${res.status}`);
    }
    return res.json();
}

export async function update_item(item_id, updatedItem) {
    const res = await apiFetch(`items/id/${item_id}`, {method: "PATCH", body: JSON.stringify(updatedItem)});
    if (!res.ok) {
        throw new Error(`Error creating article: ${res.status}`);
    }
    return res.json();
}

export async function remove_item(item_id) {
    const res = await apiFetch(`items/id/${item_id}`, {method: "DELETE"});
    if (!res.ok) {
        throw new Error(`Error creating article: ${res.status}`);
    }
    return res.json();
}

export async function create_review(item_id, newReview) {
    const res = await apiFetch(`items/id/${item_id}/reviews`, {method: "POST", body: JSON.stringify(newReview)});
    if (!res.ok) {
        throw new Error(`Error creating item: ${res.status}`);
    }
    return res.json();
}

export async function change_user_data(user_id, updatedUserData) {
    const res = await apiFetch(`user/${user_id}`, {method: "PATCH", body: JSON.stringify(updatedUserData)});
    if (!res.ok) {
        throw new Error(`Error changing user data: ${res.status}`);
    }
    return res.json();
}

export async function check_out(order, items) {
    const res = await apiFetch(`check_out`, {method: "POST", body: JSON.stringify({ order, items })});
    if (!res.ok) {
        throw new Error(`Error changing user data: ${res.status}`);
    }
    return res.json();
}

export async function change_user_password(user_id, passwords) {
    const res = await apiFetch(`user/${user_id}/password`, {method: "PATCH", body: JSON.stringify(passwords)});
    if (!res.ok) {
        throw new Error(`Error changing user data: ${res.status}`);
    }
    return res.json();
}

export async function get_item_id_by_slug(item_slug) {
    const res = await apiFetch(`items/${item_slug}/id`, {method: "GET"});
    if (!res.ok) {
        throw new Error(`Error fetching items: ${res.status}`);
    }
    return res.json();
}

export async function apiFetch(url, options = {}) {
    let accessToken = localStorage.getItem("accessToken");

    let headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`
    }

    let res = await fetch(`${API_URL}/${url}`, {...options, headers});

    if (!res.ok) {
        const refreshToken = localStorage.getItem("refreshToken");

        res = await fetch(`${API_URL}/token/refresh`, {headers, method: "POST", body: JSON.stringify({ refreshToken })});

        // if accessToken update isn't successful
        if (!res.ok) {
            throw new Error("Refresh failed");
        }

        //set new access token
        const data = await res.json();
        accessToken = data.accessToken;
        localStorage.setItem("accessToken", accessToken);

        headers = {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`
        }

        //retry fetch after successful accessToken update
        res = await fetch(`${API_URL}/${url}`, {...options, headers})
    }

    return res;
}

export async function fetchUser() {
    const accessToken = localStorage.getItem('accessToken');
    let user = null;
    let actions = null;

    if (accessToken) {
        const res_user = await fetch(`${API_URL}/token/`, {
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

        const res_actions = await fetch(`${API_URL}/user/${user.id}/allowed_actions`, {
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
