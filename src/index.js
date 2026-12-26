const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Node.js Express API is running"
    });
});

app.get("/api/health", async (req, res) => {
    const db = require("./config/database");

    try {
        const [rows] = await db.query(
            "SELECT NOW() AS databaseTime"
        );

        res.json({
            success: true,
            message: "TiDB connected successfully",
            databaseTime: rows[0].databaseTime
        });
    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

app.use("/api/users", userRoutes);

module.exports = app;