// Testing the database connection

const db = require('./Config/db');   // Testing the mariadb
async function checkConnection() {
    let conn;
    try {
        conn = await db.getConnection(); // Use the correctly defined pool
        console.log('Connected to MariaDB!');

        // Run a test query
        const rows = await conn.query('SELECT 1 as test');
        console.log('Database response:', rows);
    } catch (err) {
        console.error('MariaDB connection error:', err);
    } finally {
        if (conn) {
            await conn.release(); // Release connection instead of ending it
            console.log('Connection released');
        }
    }
}

// Call the function
checkConnection();


const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const exphbs = require("express-handlebars");// Add this for Handlebars
const session = require("express-session");
const cors = require("cors");

// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'handlebars');
app.set("views", path.join(__dirname, "views"));

// Enable CORS
app.use(
    cors({
        origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
        credentials: true
    })
);

// Configure session middleware
app.use(
    session({
        secret: process.env.SESSION_SECRET || "default_secret",
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: process.env.NODE_ENV === "production",
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);


// Set Handlebars as the view engine
app.engine(
    "handlebars",
    exphbs.engine({defaultLayout: "main", extname: ".handlebars"})
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "Views")); // Handlebars templates in Views

// Serve static files
app.use("/styles", express.static(path.join(__dirname, "Public", "styles")));
app.use("/scripts", express.static(path.join(__dirname, "Public", "scripts")));

// Routes
const userRoutes = require("./Routes/userRoutes");
const articleRoutes = require("./Routes/articleRoutes");
const commentRoutes = require("./Routes/commentRoutes");
// API routes
app.use("/api/users", userRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/comments", commentRoutes);


// Render Handlebars templates
app.get("/", (req, res) => {
    res.render("login", {title: "Login - Blogging Platform"});
});
// Render Handlebars templates
app.get("/login", (req, res) => {
    res.render("login", {title: "Login - Blogging Platform"});
});

app.get("/register", (req, res) => {
    res.render("register", {title: "Register - Blogging Platform"});
});

app.get("/articles", (req, res) => {
    res.render("articles", {
        title: "Articles - Blogging Platform",
        articles: [] // dynamic response
    });

    app.get("/comments", (req, res) => {
        res.render("comments", {
            title: "Comments - Blogging Platform",
            article: {}, // Pass article data
            comments: [] // Pass dynamic comments
        });
    });

});

// Test session route
app.get("/api/session", (req, res) => {
    if (req.session.user) {
        res.json({session: req.session.user});
    } else {
        res.status(401).json({message: "No active session."});
    }
});

// Start server
const PORT = process.env.EXPRESS_PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const multer = require('multer');
const handlebars = require("handlebars");


// Set storage engine for multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads'); // Save files in 'uploads' directory
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Save with unique timestamp as filename
    }
});

// Initialize multer with storage settings
const upload = multer({ storage: storage });

// Route to create an article with an image upload
app.post('/upload-article', upload.single('image'), async (req, res) => {
    // Access article data and image file
    const { title, content } = req.body;
    console.log("req body file", req.body)
    const imageUrl = req.file ? req.file.filename : null; // URL of the uploaded image
    console.log("image url", req.file.filename)
    const userId = req.session.user.id
    // Here you can save the article data and image URL to your database
    try {
        const result = await db.query(
            "INSERT INTO articles (title, content, user_id, image_url) VALUES (?, ?, ?, ?)",
            [title, content, userId, imageUrl]
        );
        res.status(201).json({
            message: "Article added successfully."
        });
    } catch (err) {
        console.error("Error adding article:", err);
        res.status(500).json({ message: "Database error." });
    }
});

// Serve uploaded images statically
app.use('/uploads', express.static('uploads'));






