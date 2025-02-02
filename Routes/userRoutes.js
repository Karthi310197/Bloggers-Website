const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../Config/db");

const router = express.Router();

// Register User
router.post("/register", async (req, res) => {
    const {username, password, realName, dob, bio} = req.body;

    // Validate inputs
    if (!username || !password || !realName || !dob) {
        return res.status(400).json({message: "All fields are required."});
    }

    try {
        // Hash the password
        const hash = await bcrypt.hash(password, 10);

        // Insert user into the database
        const query = `INSERT INTO users (username, password_hash, real_name, dob, bio) VALUES (?, ?, ?, ?, ?)`;
        const values = [username, hash, realName, dob, bio];

        await db.query(query, values);
        res.status(201).json({ message: "User registered successfully." });
}
    catch (err) {
        // Handle duplicate username error
        if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                message: "User already registered. Please use a different username."
            });
        }
        // Handle other errors
        console.error("Error during registration:", err);
        res.status(500).json({ message: "Internal server error." });
    }

});

module.exports = router;