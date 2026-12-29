const User = require("../models/userModel");

const userLogin = (req, res) => {

    const { username, email, password } = req.body;

    // Check whether all fields are provided
    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Invalid credentials"
        });
    }

    // Verify credentials from data.js
    const user = User.verifyUser(username, email, password);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            username: user.username,
            email: user.email
        }
    });
};

module.exports = { userLogin };