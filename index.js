const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: "sql211.infinityfree.com",
    user: "epiz_32301853",
    password: "Rimm6AzKRM8",
    database: "epiz_32301853_w318"
});

app.get("/", (req, res) => {
    res.json({ status: "API RUNNING" });
});

app.post("/api", (req, res) => {
    const d = req.body;

    const sql = `
    INSERT INTO lab_pcs 
    (pc, user, ip, ram_gb, disk_total_gb, disk_free_gb, last_seen)
    VALUES (?, ?, ?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
    user=VALUES(user),
    ip=VALUES(ip),
    ram_gb=VALUES(ram_gb),
    disk_total_gb=VALUES(disk_total_gb),
    disk_free_gb=VALUES(disk_free_gb),
    last_seen=NOW()
    `;

    db.query(sql, [
        d.pc,
        d.user,
        d.ip,
        d.ram_gb,
        d.disk_total_gb,
        d.disk_free_gb
    ]);

    res.json({ status: "ok" });
});

app.listen(3000, () => console.log("API running"));
