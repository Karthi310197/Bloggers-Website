

const mariadb = require("mariadb");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const pool = mariadb.createPool({
    host: process.env.DB_HOST || "db.trex-sandwich.com",
    user: process.env.DB_USER || "username",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "username",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool
