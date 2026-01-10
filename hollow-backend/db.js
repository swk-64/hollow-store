const { Pool } = require("pg");
require("dotenv").config();

// const host =
//     process.env.IS_CONTAINER === "true" ? "db" : "localhost";

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

module.exports = pool;