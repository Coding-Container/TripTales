const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "TRIPTALES_SECRET";

app.post("/signup", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  db.run(
    `INSERT INTO users 
    (firstname,lastname,mobile,altmobile,emergency,email,password)
    VALUES (?,?,?,?,?,?,?)`,
    [
      req.body.firstname,
      req.body.lastname,
      req.body.mobile,
      req.body.altmobile,
      req.body.emergency,
      req.body.email,
      hashed
    ],
    err => {
      if (err) return res.status(400).send("User exists");
      res.send("Signup success");
    }
  );
});

app.post("/login", (req, res) => {
  const { login, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email=? OR mobile=?`,
    [login, login],
    async (err, user) => {
      if (!user) return res.status(404).send("Not found");

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return res.status(401).send("Invalid");

      const token = jwt.sign({ id: user.id }, SECRET);
      res.json({ token });
    }
  );
});

app.listen(5000, () =>
  console.log("TripTales backend running on port 5000")
);
