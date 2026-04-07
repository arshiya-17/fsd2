const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const SECRET = "mysecretkey";

// Dummy user
const user = {
  username: "admin",
  password: "1234"
};

// LOGIN (generate token)
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(401).send("Invalid credentials");
  }
});

// PROTECTED ROUTE
app.get('/dashboard', (req, res) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) return res.status(403).send("No token");

  const token = authHeader.split(' ')[1];

  try {
    const verified = jwt.verify(token, SECRET);
    res.send("Welcome " + verified.username);
  } catch {
    res.status(401).send("Invalid token");
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));