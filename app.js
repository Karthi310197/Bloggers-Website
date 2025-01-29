const db = require('./Config/db');
(async () => {
    try {
        const [rows] = await db.query('SELECT 1 + 20 AS result');
        console.log('Database connected:', rows[0].result);
    } catch (error) {
        console.error('Database connection failed:', error);
    }
})();
//