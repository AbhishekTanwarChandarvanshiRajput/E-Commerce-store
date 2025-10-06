const jwtProvider = require("../Config/jwtProvider.js");
const userService = require("../services/user.service.js");

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; 
    if (!token) {
      return res.status(401).send({ error: "Token not found" });
    }

    const userId = jwtProvider.getUserIdFromToken(token);

    const user = await userService.findUserById(userId);

    req.user = user;
    // only call next if everything is okay
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
  next(); 
};

module.exports = authenticate;
