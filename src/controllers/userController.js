const db = require("../config/database");

// GET ALL USERS
exports.getUsers = async (req, res) => {
    try {
        const [users] = await db.query(
            "SELECT * FROM users ORDER BY id DESC"
        );

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Database error"
        });
    }
};

// CREATE USER
exports.createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        const [result] = await db.execute(
            "INSERT INTO users (name, email) VALUES (?, ?)",
            [name, email]
        );

        res.status(201).json({
            success: true,
            message: "User created successfully",
            id: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Unable to create user"
        });
    }
};