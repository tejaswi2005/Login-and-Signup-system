
const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');

const app = express();

// Static files and middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: 'mySecret',
  resave: false,
  saveUninitialized: true
}));

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Coder@132005',
  database: 'Projectapp'
});

// Serve HTML form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle Signup
app.post('/signup', (req, res) => {
  const {
    fullname, email, username, phone,
    password, confirmPassword, dob,
    gender, profession
  } = req.body;

  if (password !== confirmPassword) {
    return res.send("<script>alert('Passwords do not match'); window.history.back();</script>");
  }

  const checkQuery = "SELECT * FROM users WHERE email = ? OR username = ?";
  db.query(checkQuery, [email, username], (err, results) => {
    if (results.length > 0) {
      return res.send("<script>alert('Email or Username already exists'); window.history.back();</script>");
    }

    const insertQuery = `
      INSERT INTO users (fullname, email, username, phone, password, dob, gender, profession)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(insertQuery, [fullname, email, username, phone, password, dob, gender, profession], (err) => {
      if (err) return res.send("DB error");
      res.send("<script>alert('Signup successful'); window.location.href='/';</script>");
    });
  });
});

// Handle Login
app.post('/login', (req, res) => {
  const { loginIdentifier, password } = req.body;

  const loginQuery = "SELECT * FROM users WHERE (email = ? OR username = ?) AND password = ?";
  db.query(loginQuery, [loginIdentifier, loginIdentifier, password], (err, results) => {
    if (results.length > 0) {
      req.session.user = results[0];
      return res.send("<script>alert('Login successful!'); window.location.href='/';</script>");
    } else {
      return res.send("<script>alert('Invalid credentials'); window.history.back();</script>");
    }
  });
});

// Start Server
app.listen(8080, () => {
  console.log("Server started on http://localhost:8080");
});
