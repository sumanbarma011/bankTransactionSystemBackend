const userModel = require("../models/user.model");
require("dotenv").config();

const Jwt = require("jsonwebtoken");

async function authMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "Unauthorized access, token is missing" });
  }
  try {
    const decoded = Jwt.verify(token, process.env.JWT_SECRET);
    // const user = await userModel.findById(decoded._id);
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Unauthorized access, token is invalid" });
  }
}
