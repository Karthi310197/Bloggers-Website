
// Testing the database connection

const db = require('./Config/db');   //
(async () => {
    try {
        const [rows] = await db.query('SELECT 1 + 20 AS result');
        console.log('Database connected:', rows[0].result);
    } catch (error) {
        console.error('Database connection failed:', error);
    }
})();


const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const exphbs = require("express-handlebars");             // Add this for Handlebars

// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'handlebars');
app.set("views", path.join(__dirname, "views"));

// Set Handlebars as the view engine
app.engine(
    "handlebars",
    exphbs.engine({ defaultLayout: "main", extname: ".handlebars" })
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "Views")); // Handlebars templates in Views

// Serve static files
app.use("/styles", express.static(path.join(__dirname, "Public", "styles")));
app.use("/scripts", express.static(path.join(__dirname, "Public", "scripts")));

// Render Handlebars templates
 app.get("/", (req, res) => {
    res.render('index');
});
//
 app.get("/register", (req, res) => {
     res.render("register", { title: "Register - Blogging Platform" });
});

// Start server
const PORT = process.env.EXPRESS_PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
