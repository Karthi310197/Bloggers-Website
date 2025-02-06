const express = require("express");
const db = require("../Config/db");

const router = express.Router();

// Add Comment
router.post("/", async (req, res) => {
    const { articleId, content } = req.body;
    const userId = req.session.user.id;

    console.log("Session Data:", req.session); // Debugging

    if (!req.session.user || !req.session.user.id) {
        return res.status(401).json({ message: "User not authenticated." });
    }


    if (!articleId || !content) {
        return res.status(400).json({ message: "Article ID and content are required." });
    }

    try {
        // // Check if the article exists
        // const [articleCheck] = await db.query(
        //     "SELECT id FROM articles WHERE id = ?",
        //     [articleId]
        // );
        // if (articleCheck.length === 0) {
        //     return res.status(404).json({ message: "Article not found." });
        // }

        // Insert the comment
        const result = await db.query(
            "INSERT INTO commentsblog (article_id, user_id, content, created_at) VALUES (?, ?, ?, NOW())",
            [articleId, userId, content]
        );

        res.status(201).json({
            message: "Comment added successfully."

        });
    } catch (err) {
        console.error("Error adding comment:", err);
        res.status(500).json({ message: "Database error." });
    }
});


router.delete("/articles/:articleId/:id", async (req, res) => {
    const { articleId, commentId } = Number(req.params.id);
    const userId = req.session.user.id;

    console.log("Article ID:", articleId);  // Confirm articleId
    console.log("Comment ID:", commentId);  // Confirm commentId
    console.log("User ID:", userId);        // Confirm user ID from session

    // Validate commentId and articleId
    if (!commentId || isNaN(commentId) || !articleId || isNaN(articleId)) {
        return res.status(400).json({ message: "Valid comment and article IDs are required." });
    }

    try {
        // Log the query you're using
        const query = "SELECT * FROM commentsblog WHERE id = ?";
        console.log("Running query:", query, "with commentId:", commentId);

        const [comments] = await db.query(query, [commentId]);

        console.log("Query result:", comments);  // Log the result to see what's returned

        // if (!comments || comments.length === 0) {
        //     return res.status(404).json({ message: "Comment not found." });
        // }
        //
        // if (comments[0].user_id !== userId) {
        //     return res.status(403).json({ message: "Unauthorized to delete this comment." });
        // }

        const result = await db.query("DELETE FROM commentsblog WHERE id = ?", [commentId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Comment not found." });
        }

        res.status(200).json({ message: "Comment deleted successfully." });
    } catch (err) {
        console.error("Error deleting comment:", err);
        res.status(500).json({ message: "Database error." });
    }
});




module.exports = router;