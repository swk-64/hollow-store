INSERT INTO roles (name)
VALUES
    --1 - user, 2 - admin
    ('user'),
    ('admin');

INSERT INTO permissions (name)
VALUES
    ('view_all_orders'),
    ('view_self_orders'),
    ('change_account_data'),
    ('add_new_item'),
    ('remove_item'),
    ('modify_item'),
    ('add_new_review'),
    ('check_allowed_actions'),
    ('check_self_user');

INSERT INTO role_permissions (role_id, permission_id)
VALUES
    -- User
    (1, 2),
    (1, 3),
    (1, 7),
    (1, 8),
    (1, 9),

    -- Admin
    (2, 1),
    (2, 4),
    (2, 5),
    (2, 6),
    (2, 2),
    (2, 3),
    (2, 7),
    (2, 8),
    (2, 9);

-- Seed Users
INSERT INTO users (username, email, password_hash, created_at, default_delivery_address, role_id)
VALUES
    ('alice', 'alice@example.com', 'hash123', '2026-08-16 21:07:55.237866', '123 Main St, Vladivostok', 2),
    ('bob', 'bob@example.com', 'hash456', '2026-04-26 21:07:55.237116', '456 Oak Ave, Moscow', 1),
    ('charlie', 'charlie@example.com', 'hash789', '2026-01-09 21:07:55.277816', '789 Pine Rd, St Petersburg', 1),
    ('swk_64_admin', 'daniil.minapov@yandex.ru', '$2b$10$3GfICr7mrfyV1pEmVS9.1O9VEeEwoMHnB1AO18VXL9crGaBUVHR5.', '2026-01-03 21:07:55.237816', 'Vladivostok', 2),
    ('swk_64_user', 'daniil.minapov@gmail.com', '$2b$10$GHRQtWha7JnAlYDZE0T6puuRzeSgzcvbo0WAMdWVst7sIdABPi.ee', '2026-01-03 20:58:59.855297', 'New York', 1);

-- Seed Categories
INSERT INTO categories (category_name, slug)
VALUES
    ('Electronics', 'electronics'),
    ('Books', 'books'),
    ('Clothing', 'clothing');

-- Seed Items
INSERT INTO items (name, slug, category_id, price, description) --image_url
VALUES
    ('Laptop Pro 15', 'laptop-pro-15', 1, 1200, 'High performance laptop'),
    ('Wireless Headphones', 'wireless-headphones', 1, 150, 'Noise cancelling headphones'),
    ('Novel: The Great Adventure', 'novel-great-adventure', 2, 20, 'Exciting fantasy novel'),
    ('Winter Jacket', 'winter-jacket', 3, 200, 'Warm and durable jacket');

-- Seed Reviews
INSERT INTO reviews (contents, author_id, item_id)
VALUES
    ('Amazing laptop, super fast!', 1, 1),
    ('Headphones have great sound quality.', 2, 2),
    ('Loved the story, couldn’t put it down.', 3, 3),
    ('Keeps me warm in Vladivostok winters.', 1, 4);

-- Seed Orders
INSERT INTO orders (user_id, customer_name, customer_lastname, delivery_address, order_total)
VALUES
    (1, 'Alice', 'Ivanova', '123 Main St, Vladivostok', 1350),
    (2, 'Bob', 'Petrov', '456 Oak Ave, Moscow', 220);

-- Seed Order Items
INSERT INTO order_items (order_id, item_id, item_quantity, item_price, item_total)
VALUES
    (1, 1, 1, 1200, 1200), -- Laptop
    (1, 2, 1, 150, 150),   -- Headphones
    (2, 3, 1, 20, 20),     -- Book
    (2, 4, 1, 200, 200);   -- Jacket
