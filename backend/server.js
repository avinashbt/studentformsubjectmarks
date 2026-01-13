const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "school",
  port: 3306
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

app.post("/add-marks", (req, res) => {
  const { student_name, maths, science, english } = req.body;

  const total = maths + science + english;
  const percentage = (total / 300) * 100;

  const sql = `
    INSERT INTO student_marks 
    (student_name, maths, science, english, total, percentage)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [student_name, maths, science, english, total, percentage],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Marks added successfully" });
    }
  );
});

app.get("/marks", (req, res) => {
  db.query("SELECT * FROM student_marks", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
