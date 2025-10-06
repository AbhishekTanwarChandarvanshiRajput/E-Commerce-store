const userService = require("../services/user.service");
const jwtProvider = require("../Config/jwtProvider");

const getUserProfile = async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).send({ error: "No token provided" });

        const token = authHeader.split(" ")[1];
        const userId = jwtProvider.getUserIdFromToken(token);
        const user = await userService.findUserById(userId);

        return res.status(200).send(user);
    } catch (error) {
        return res.status(500).send({ error: error.message });
    }
};
const getAllUsers=async(req,res)=>{
    try {
        const users=await userService.getAllUsers();
        return res.status(200).send(users)
    } catch (error) {
        return res.status(500).send({error:error.message})
    }
}

module.exports = { getUserProfile,getAllUsers };
