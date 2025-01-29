

const mysql = require("mysql2");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || "db.trex-sandwich.com",
    user: process.env.DB_USER || "ad887",
    password: process.env.DB_PASSWORD || "1670861",
    database: process.env.DB_NAME || "ad887",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool.promise();
