const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");


const app = express();
app.use(cors());
app.use(bodyParser.json());

/* Save message */
app.post("/message", (req, res) => {
    const { sender, message, language } = req.body;

    const sql = "INSERT INTO messages (sender, message, language) VALUES (?, ?, ?)";
    db.query(sql, [sender, message, language], err => {
        if (err) return res.status(500).send(err);
        res.json({ success: true });
    });
});

/* Get chat history */
app.get("/messages", (req, res) => {
    db.query("SELECT * FROM messages ORDER BY created_at ASC", (err, rows) => {
        if (err) return res.status(500).send(err);
        res.json(rows);
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000 🚀");
});
