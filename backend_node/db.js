import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",          // your MySQL username
  password: "",          // your MySQL password
  database: "kashmiriconnect_db" // your actual DB name
});

db.connect(err => {
  if (err) {
    console.error("MySQL connection failed:", err);
  } else {
    console.log("✅ MySQL connected successfully");
  }
});

export default db;
