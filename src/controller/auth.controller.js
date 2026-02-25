const userModel = require("../models/user.model");
const json = require("jsonwebtoken");
const emailService = require("../services/email.service");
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
  await emailService.sendRegistrationEmail(user.email, user.name);
}

/**
 * -user login controller
 * - /api/auth/login
 */

async function userLoginController(req, res) {
  const { email, password } = req.body;
  console.log(password);

  const user = await userModel.findOne({ email: email }).select("+password");
  console.log(user);

  if (!user) {
    return res
      .status(404)
      .json({ message: "User not find with this email", status: "failed" });
  }
  const isValidUser = await user.comparePassword(password);
  if (!isValidUser) {
    return res
      .status(401)
      .json({ message: "Invalid Password", status: "failed" });
  }
  const token = json.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("token", token);
  res.status(200).json({
    user: { _id: user._id, email: user.email, name: user.name },
    token,
  });
}
module.exports = {
  userRegisterController,
  userLoginController,
};
