const { Router } = require('express');
const authController = require("../controllers/auth.controllers.js");
const authRouter = Router();
const authMiddleware = require("../middleware/auth.middleware.js");

//POST api/auth/register
authRouter.post("/register", authController.registerUserController)

//POST api/auth/login
authRouter.post("/login", authController.loginUserController)

//GET api/auth/logout
authRouter.get("/logout", authController.logoutUserController)

//GET api/auth/get-me
authRouter.get("/get-me", authMiddleware, authController.getMeController)

module.exports = authRouter;