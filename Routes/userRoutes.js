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


    }
