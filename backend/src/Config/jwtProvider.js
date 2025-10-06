const jwt = require("jsonwebtoken");
const SECRET_KEY = "your_secret_key_here"; // change this to env variable in production

const generateToken = (userId) => {
    return jwt.sign({ userId }, SECRET_KEY, { expiresIn: "7d" });
};

const getUserIdFromToken = (token) => {
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        return decoded.userId;
    } catch (err) {
        throw new Error("Invalid Token");
    }
};

module.exports = { generateToken, getUserIdFromToken };
