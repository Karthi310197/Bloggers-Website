const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../Config/db");

const router = express.Router();

// Register User
router.post("/register", async (req, res) => {
    const {username, password, realName, dob, bio} = req.body;
})