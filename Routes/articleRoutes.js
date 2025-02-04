
const express = require("express");
const db = require("../Config/db");
const router = express.Router();

// Add a new article
router.post("/", async (req, res) => {
    const { title, content } = req.body;
    const userId = req.session.user.id;

    if (!title || !content) {
        return res.status(400).json({ message: "Title and content are required." });
    }

    try {
        const result = await db.query(
            "INSERT INTO articles (title, content, user_id) VALUES (?, ?, ?)",
            [title, content, userId]
        );
        res.status(201).json({
            message: "Article added successfully."
        });
    } catch (err) {
        console.error("Error adding article:", err);
        res.status(500).json({ message: "Database error." });
    }
});




module.exports = router;
