const userService = require("../services/user.service");
const jwtProvider = require("../Config/jwtProvider");
const bcrypt = require("bcrypt");

const register = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);
        const jwt = jwtProvider.generateToken(user._id);
        return res.status(200).send({ jwt, user, message: "Register success" });
    } catch (error) {
        console.error(error);
        return res.status(500).send({ error: error.message });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userService.getUserByEmail(email);
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(401).send({ message: "Invalid Password" });

        const jwt = jwtProvider.generateToken(user._id);
        return res.status(200).send({ jwt, user, message: "Login success" });
    } catch (error) {
        return res.status(500).send({ error: error.message });
    }
};

module.exports = { register, login };
