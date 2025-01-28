const mysql = require('mysql2/promise');
const pool = mysql.createPool({
    host: 'db.trex-sandwich.com',
    user: 'ad887',
    password: '1670861',
    database: 'ad887',
});
module.exports = pool;