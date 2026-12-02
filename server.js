require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const session = require("express-session");

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.static("Public"));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax"
    }
}));

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(function(err) {
    if (err) {
        console.log("Database connection failed");
    } else {
        console.log("Connected to database");
    }
});

app.get("/api/faqs", function(req, res) {
    db.query("SELECT * FROM faq ORDER BY faq_id", function(err, results) {
        if (err) {
            return res.status(500).json({ error: "Database error" });
        }

        res.json(results);
    });
});

app.post("/login", function(req, res) {
    const username = req.body.username;
    const password = req.body.password;

    db.query("SELECT * FROM users WHERE username = ?", [username], async function(err, results) {
        if (err) {
            return res.status(500).send("Database error");
        }

        if (results.length === 0 || !password) {
            return res.status(401).send("Invalid username or password");
        }

        const user = results[0];

        if (!(await bcrypt.compare(password, user.password))) {
            return res.status(401).send("Invalid username or password");
        }

        req.session.regenerate(function(err) {
            if (err) {
                return res.status(500).send("Login error");
            }

            req.session.userId = user.user_id;
            res.send("Login successful!");
        });
    });
});

app.listen(process.env.PORT, function() {
    console.log("Server running at http://localhost:3000");
});
