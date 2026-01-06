CREATE TABLE roles (
                       id SERIAL PRIMARY KEY,
                       name VARCHAR(100)

);

CREATE TABLE permissions (
                             id SERIAL PRIMARY KEY,
                             name VARCHAR(100)

);

CREATE TABLE role_permissions (
    role_id INT NOT NULL,
    permission_id INT NOT NULL,
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
);

CREATE TABLE users (
                       id SERIAL PRIMARY KEY,
                       username VARCHAR(100) NOT NULL,
                       email VARCHAR(255) UNIQUE NOT NULL,
                       password_hash VARCHAR(255) NOT NULL,
                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                       default_delivery_address TEXT,
                       name VARCHAR(100),
                       lastname VARCHAR(100),
                       role_id INT REFERENCES roles(id) NOT NULL
);

CREATE TABLE categories (
                            id SERIAL PRIMARY KEY,
                            category_name VARCHAR(100) NOT NULL,
                            slug VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE items (
                       id SERIAL PRIMARY KEY,
                       name VARCHAR(200) NOT NULL,
                       slug VARCHAR(200) UNIQUE NOT NULL,
                       category_id INT REFERENCES categories(id) ON DELETE SET NULL,
                       price INT NOT NULL,
                       description TEXT NOT NULL,
                       image_url TEXT DEFAULT 'hollow256.png'
);

CREATE TABLE reviews (
                          id SERIAL PRIMARY KEY,
                          contents TEXT NOT NULL,
                          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                          author_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                          item_id INT NOT NULL REFERENCES items(id) ON DELETE CASCADE
);

CREATE TABLE orders (
                       id SERIAL PRIMARY KEY,
                       user_id INT REFERENCES users(id) ON DELETE SET NULL,
                       customer_name VARCHAR(100) NOT NULL,
                       customer_lastname VARCHAR(100) NOT NULL,
                       delivery_address TEXT NOT NULL,
                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                       order_total INT NOT NULL
);

CREATE TABLE order_items (
                        id SERIAL PRIMARY KEY,
                        order_id INT REFERENCES orders(id) ON DELETE CASCADE,
                        item_id INT REFERENCES items(id) ON DELETE SET NULL,
                        item_name VARCHAR(100),
                        item_quantity INT NOT NULL,
                        item_price INT NOT NULL,
                        item_total INT NOT NULL
);