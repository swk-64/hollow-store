const express = require("express");
const cors = require("cors");
const pool = require("./db");
const path = require("path");

require("dotenv").config();

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());
app.use('/images', express.static('images'));

// Token API

app.post("/api/token", async (req, res) => {
    const { username, password } = req.body;

    try {
        const userResult = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
        if (userResult.rows.length === 0) return res.status(401).json({ error: "Invalid username" });

        const user = userResult.rows[0];
        const valid = await bcrypt.compare(password, user.password_hash);
        if (!valid) return res.status(401).json({ error: "Invalid password" });

        // Access token (short-lived)
        const accessToken = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_ACCESS_SECRET,
            { expiresIn: "15m" }
        );

        // Refresh token (long-lived)
        const refreshToken = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ accessToken, refreshToken });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.post("/api/token/refresh", async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.sendStatus(401);

    try {

        jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, user) => {
            if (err) return res.sendStatus(403);

            const accessToken = jwt.sign(
                { id: user.id, username: user.username },
                process.env.JWT_ACCESS_SECRET,
                { expiresIn: "15m" }
            );

            res.json({ accessToken });
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.get("/api/token", authMiddleware(9), (req, res) => {
    res.json({ username: req.user.username, id: req.user.id });
});
// End of Token API

//Orders API

//Get all orders
app.get("/api/orders", authMiddleware(1), async (req, res) => {
    try {
        const ordersQuery = `
            SELECT id, 
                   customer_name, 
                   customer_lastname, 
                   delivery_address, 
                   created_at, 
                   order_total 
            FROM orders
        `;
        const result = await pool.query(ordersQuery);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

//Get order details
app.get("/api/orders/:id", authMiddleware(2), async (req, res) => {
    const { id: order_id } = req.params;
    const user_id = req.user.id;

    try {
        const orderQuery = `
            SELECT oi.item_id,
                   oi.item_name,
                   oi.item_quantity,
                   oi.item_price,
                   oi.item_total
            FROM users u
            JOIN orders o ON u.id = o.user_id
            JOIN order_items oi ON o.id = oi.order_id
            WHERE u.id = $1 AND o.id = $2
        `;
        const result = await pool.query(orderQuery, [user_id, order_id]);
        if (result.rows.length === 0) {
            return res.status(300).json({ error: "Access Denied" });
        }
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});
//End Orders API

// User API

//Get user info
app.get("/api/user/:id", authMiddleware(9), async (req, res) => {
    try{
        const userQuery = `
            SELECT username, email, created_at, default_delivery_address, name, lastname 
            FROM users 
            WHERE id = $1`;
        const result = await pool.query(userQuery, [req.user.id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

//Get all allowed actions for certain user
app.get("/api/user/:id/allowed_actions", authMiddleware(8), async (req, res) => {
    try {
        const user_id = req.user.id;

        const result = await pool.query(
            `
                SELECT p.name
                FROM users u
                JOIN roles r ON u.role_id = r.id
                JOIN role_permissions rp ON r.id = rp.role_id
                JOIN permissions p ON rp.permission_id = p.id
                WHERE u.id = $1`, [user_id]
        );
        res.json({actions: result.rows});
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

//register new user
app.post("/api/user", async (req, res) => {
    const { username, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    try {
        const result = await pool.query(
            "INSERT INTO users (username, email, password_hash, role_id) VALUES ($1, $2, $3, 1) RETURNING id, username",
            [username, email, passwordHash]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

//Update general user data
app.patch("/api/user/:id", authMiddleware(3), async (req, res) => {
    const { username, email, name, lastname, default_delivery_address } = req.body;
    const user_id = req.user.id;

    try {
        const changeUserQuery = `
            UPDATE users 
            SET 
                username = $2, 
                email = $3, 
                name = $4, 
                lastname = $5, 
                default_delivery_address = $6
            WHERE id = $1
        `;
        const result = await pool.query(
            changeUserQuery,
            [user_id, username, email, name, lastname, default_delivery_address]
        );
        res.json({message: "Updated successfully"});
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

//Update user password
app.patch("/api/user/:id/password", authMiddleware(3), async (req, res) => {
    const { current_password, new_password } = req.body;
    const user_id = req.user.id;

    try {
        const checkPasswordQuery = `
                    SELECT password_hash
                    FROM users
                    WHERE id = $1
        `;

        let result = await pool.query(
            checkPasswordQuery,
            [user_id]
        );

        const storedHash = result.rows[0].password_hash;
        const isMatch = await bcrypt.compare(current_password, storedHash);

        if (!isMatch) return res.status(400).json({ error: "Current password is incorrect" });

        const new_password_hash = await bcrypt.hash(new_password, 10);

        const changePasswordQuery = `
                    UPDATE users
                    SET password_hash = $2
                    WHERE id = $1;
        `;

        result = await pool.query(
            changePasswordQuery,
            [user_id, new_password_hash]
        );

        res.json({message: "Password updated successfully"});
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// Get all user's orders
app.get("/api/user/:id/orders", authMiddleware(2), async (req, res) => {
    const user_id = req.user.id;
    try {
        const userOrdersQuery = `
        SELECT 
            id, 
            customer_name, 
            customer_lastname, 
            delivery_address, 
            created_at, 
            order_total 
        FROM orders 
        WHERE user_id = $1
        `;
        const result = await pool.query(
            userOrdersQuery,
            [user_id]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});
// End of User API

// Categories API
app.get("/api/categories", async (req, res) => {
    try {
        const result = await pool.query("SELECT id, category_name FROM categories ORDER BY category_name");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});
//End of categories API

// Reviews API


//Get all reviews
app.get("/api/reviews", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM reviews")
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});
// End of Reviews API

//Item API
app.get("/api/items/id/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const ItemQuery = `
            SELECT i.id,
                   i.slug,
                   i.name,
                   i.description,
                   i.price,
                   i.image_url,
                   c.category_name
            FROM items i
                     JOIN categories c ON i.category_id = c.id
            WHERE i.id = $1
        `;

        const item_res = await pool.query(ItemQuery, [id]);

        if (item_res.rows.length === 0) {
            return res.status(404).json({ error: "Item not found" });
        }

        const item = item_res.rows[0];
        res.json(item);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.get("/api/items/", async (req, res) => {
    try {
        const itemsQuery = `
            SELECT items.id, items.name, items.slug, items.price, items.image_url FROM items
        `;
        const result = await pool.query(itemsQuery);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

app.post("/api/items", authMiddleware(4), async (req, res) => {
    try {
        const { name, price, category_id, image_url } = req.body;

        const slug = await makeSlug(name);
        const result = await pool.query(
            "INSERT INTO items (name, price, description, category_id, slug, image_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
            [name, price, category_id, slug, image_url]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.patch("/api/items/id/:id", authMiddleware(6), async (req, res) => {
    const { name, category_id, price, description, image_url } = req.body;
    const { id: item_id } = req.params;
    const new_slug = await makeSlug(name);

    try {
        const changeItemQuery = `
            UPDATE items 
            SET 
                name = $2, 
                category_id = $3, 
                price = $4, 
                description = $5, 
                image_url = $6,
                slug = $7
            WHERE id = $1
        `;
        const result = await pool.query(
            changeItemQuery,
            [item_id, name, category_id, price, description, image_url, new_slug]
        );
        res.json({message: "Updated successfully"});
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.delete("/api/items/id/:id", authMiddleware(5), async (req, res) => {
    try {
        const { id } = req.params;
        const ItemQuery = `
DELETE FROM items 
       WHERE id = $1
RETURNING id
        `;

        const item_res = await pool.query(ItemQuery, [id]);

        if (item_res.rows.length === 0) {
            return res.status(404).json({ error: "Item not found" });
        }
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.get("/api/items/id/:id/reviews", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`SELECT 
                                            r.id, 
                                            r.contents, 
                                            r.created_at, 
                                            u.username 
                                        FROM reviews r 
                                            JOIN users u ON r.author_id = u.id 
                                        WHERE r.item_id = $1`, [id]);
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.post("/api/items/id/:id/reviews", authMiddleware(7), async (req, res) => {
    try {
        const { id: item_id } = req.params;

        const { review } = req.body;

        const { id: author_id } = req.user;

        const result = await pool.query("INSERT INTO reviews (contents, author_id, item_id) VALUES ($1, $2, $3) RETURNING *",
            [review, author_id, item_id])

        res.json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

//Get item id by its slug
app.get("/api/items/:slug/id", async (req, res) => {
    try {
        const { slug } = req.params;
        const id = await getItemIdBySlug(slug);
        res.json({ id });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});
//End of Item API

// Middleware
function authMiddleware(permission_id) {
    return async function (req, res, next) {
        const authHeader = req.headers["authorization"];
        if (!authHeader) return res.status(401).json({ error: "No token provided" });

        const token = authHeader.split(" ")[1]; // "Bearer <token>"
        try {
            req.user = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
            const user_id = req.user.id;

            const authQuery = `
                SELECT EXISTS 
                    ( SELECT 1 
                      FROM role_permissions rp 
                          JOIN users u ON rp.role_id = u.role_id 
                      WHERE u.id = $1 AND rp.permission_id = $2 );
        `;
            const res = await pool.query(authQuery, [user_id, permission_id]);

            const hasPermission = res.rows[0].exists;

            if (!hasPermission) { return res.status(403).json({ error: 'Forbidden' }); }

            next();
        } catch (err) {
            return res.status(403).json({ error: "Invalid token" });
        }
    }
}

// Helping functions


// Get item id by its slug
async function getItemIdBySlug(slug) {
    const res = await pool.query(
        "SELECT id FROM items WHERE slug = $1",
        [slug]
    );

    return res.rows[0].id;
}

app.get("/api/ping", async (req, res) => {
    res.json({ message: "pong" })
});

//Check out
app.post("/api/check_out", authMiddleware(3), async (req, res) => {
    const { order, items } = req.body;
    const user_id = req.user.id;

    try {
        const OrderQuery = `
        INSERT INTO orders(            
                           user_id,
                           customer_name,
                           customer_lastname,
                           delivery_address,
                           order_total
        )
        VALUES
            ($1, $2, $3, $4, $5)
        RETURNING id
        `;
        const result = await pool.query(
            OrderQuery,
            [user_id, order.name, order.lastname, order.delivery_address, order.total]
        );
        const order_id = result.rows[0].id;

        const values = [];
        const placeholders = items
            .map((item, i) => {
                const idx = i * 6; // 6 columns per row
                values.push(order_id, item.id, item.name, item.quantity, item.price, item.price * item.quantity);
                return `($${idx + 1}, $${idx + 2}, $${idx + 3}, $${idx + 4}, $${idx + 5}, $${idx + 6})`;
            })
            .join(", ");

        const itemQuery = `
                INSERT INTO order_items (order_id, item_id, item_name, item_quantity, item_price, item_total)
                VALUES ${placeholders}
            `;

        await pool.query(itemQuery, values);


        res.json({message: "Order created successfully"});
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// async function getItemByIdHandler(req, res, id) {
//
//     const articleQuery = `SELECT a.id AS article_id, a.title, a.contents, a.created_at, u.username, c.category_name
//     FROM articles a JOIN users u ON articles.author_id = users.id
//     JOIN categories c ON articles.category_id = categories.id WHERE articles.id = $1`;
//
//         const article_res = await pool.query(articleQuery, [id]);
//
//         if (article_res.rows.length === 0) {
//             return res.status(404).json({ error: "Article not found" });
//         }
//
//         return article_res.rows[0];
// }

async function makeSlug(title){
    try {
        // const result = await pool.query("SELECT slug FROM articles");
        // const existingSlugs = result.rows.map(r => r.slug);

        let slug = title
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9\-]/g, "");

        // if (existingSlugs.includes(slug)) {
        //     let counter = 1;
        //     while (existingSlugs.includes(slug)) {
        //         slug = `${slug}-${counter}`;
        //         counter++;
        //     }
        // }
        return slug;

    } catch (err) {
        console.error(err);
    }
}

if (process.env.NODE_ENV === "production") {
    const frontendPath = path.join(__dirname, "../hollow-news-frontend/dist");

    app.use(express.static(frontendPath));

    app.use((req, res) => {
        res.sendFile(path.join(frontendPath, "index.html"));
    });
}

app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});