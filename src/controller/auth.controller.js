const userModel = require("../models/user.model");
const json = require("jsonwebtoken");

/** 
  - user register controller
  - /api/auth/register 

*/
async function userRegisterController(req, res) {
  const { email, name, password } = req.body;
  const ifExits = await userModel.findOne({ email: email });
  if (ifExits) {
    return res
      .status(422)
      .json({ message: "User already exits with email.", status: "failed" });
  }
  const user = await userModel.create({
    email,
    name,
    password,
  });
  const token = json.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("token", token);
  res.status(201).json({
    user: { _id: user._id, email: user.email, name: user.name },
    token,
  });
}

module.exports = {
  userRegisterController,
};
