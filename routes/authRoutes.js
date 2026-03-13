const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { users } = require("../data/db");

const router = express.Router();

const SECRET = "secret123";


router.post("/register", async (req, res) => {

  const { email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = {
    id: Date.now(),
    email,
    password: hashed
  };

  users.push(user);

  res.json({
    success: true,
    message: "User registered"
  });

});


router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not found"
    });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(400).json({
      success: false,
      message: "Wrong password"
    });
  }

  const token = jwt.sign(
    { userId: user.id },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    success: true,
    token
  });

});

module.exports = router;