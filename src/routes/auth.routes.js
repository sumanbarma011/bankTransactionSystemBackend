const express = require("express");

const router = express.Router();

const authController = require("../controller/auth.controller");

/* the api key for user registration is:

    /api/auth/register

*/
router.post("/register", authController.userRegisterController);
/* the api key for user login is:

    /api/auth/login

*/
router.post("/login", authController.userLoginController);

module.exports = router;
