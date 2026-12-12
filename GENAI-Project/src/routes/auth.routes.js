const { Router } = require('express');
const authController = require("../controllers/auth.controllers.js");

const authRouter = Router();

authRouter.post("/register", authController.registerUserController)

authRouter.post("/login", authController.loginUserController)

authRouter.get("/logout", authController.logoutUserController)

module.exports = authRouter;