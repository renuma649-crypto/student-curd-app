const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static("public"));
const PORT = 3000;
const dbPath = path.join(__dirname,"students.db");
const db = new sqlite3.Database(dbPath);
db.run(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        course TEXT NOT NULL
    )
`);


app.get("/students", (req, res) => {
    db.all("SELECT * FROM students", [], (err, rows) => {
        if (err) {
            return
res.status(500).json({ error:err.message });            
        }
        res.json(rows);
    });
});
app.post("/students", (req, res) => {
    const { name, email, course } = req.body;
    if ( !name || !email || !course) {
        return res.status(400).json({
        
            error: "All fields are required"
        });
    }

db.run(
    "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
    [name,email,course],
    function(err) {
        if (err) {
            return
res.status(400).json({ error: err.message });
        }
        res.status(201).json({
            message: "Student added successfully",
            id: this.lastID
        });
      }
    );
});
app.put("/students/:id", (req, res) => {
    const { name, email, course } = req.body;
    const { id } = req.params;
    if (!name || !email || !course) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

db.run(
    "UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?",
    [name, email, course, id],
    function(err) {
        if (err) {
            return
res.status(400).json({ error: err.message });            
        }
        if (this.changes == 0) {
            return res.status(404).json({
                error: "Student not found"
            });
        }
        res.json({ message: "Student updated successfully"});
    }
  );
});
app.delete("/students/:id", (req, res) => {
    const id = req.params.id;
    db.run(
        "DELETE FROM students WHERE id = ?",
        [id],
        function(err) {
            if (err) {
                return
res.status(500).json({ error: err.message });                
            }
            if (this.changes == 0) {
                return
res.status(404).json({ error: "Student not found" });                
            }
            res.json({ message: "Student deleted successfully" });
        }
    );
});
app.listen(PORT, () => {
    console.log("Server running on port " +  
        PORT);
});