const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // change if needed
  password: "",      // your MySQL password
  database: "hotel"  // create this database
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL connected");
});

// ✅ API route
app.post("/reserve", (req, res) => {
  const { name, checkin, checkout, guests, room } = req.body;

  const sql = "INSERT INTO bookings (name, checkin, checkout, guests, room) VALUES (?,?,?,?,?)";
  db.query(sql, [name, checkin, checkout, guests, room], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error saving booking");
    }
    res.send(`Hi ${name}, your stay was reserved.`);
  });
});

// ✅ Contact form route
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?,?,?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error saving contact message");
    }
    res.send(`Hi ${name}, we received your message. We’ll get back to you soon!`);
  });
});


app.listen(3000, () => console.log("Server running on port 3000"));
