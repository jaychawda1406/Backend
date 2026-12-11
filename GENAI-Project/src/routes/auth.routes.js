/**
 * @file src/routes/auth.routes.js
 * @description Authentication Routes Configuration.
 * Yeh file authentication se jude sabhi API endpoints (jaise user registration,
 * login, etc.) ke routes define karti hai aur unhe unke respective controller
 * functions (`src/controllers/auth.controllers.js`) se connect karti hai.
 * Phir is `authRouter` ko export kiya jaata hai taaki `src/app.js` me ise
 * `/api/auth` base path par mount kiya ja sake.
 */

// Express package se sirf `Router` function ko destructure karke import karta hai jo modular routes banane ke kaam aata hai | Use: Neeche `Router()` call karke `authRouter` instance create karne ke liye
const { Router } = require('express');

// `src/controllers/auth.controllers.js` file se authentication controller functions (jaise `registerUserController`) ko import karta hai | Use: Neeche route endpoints par request handler ke roop me pass karne ke liye
const authController = require("../controllers/auth.controllers.js");

/**
 * Authentication endpoints handle karne ke liye Express Router instance.
 * @type {import('express').Router}
 */
// Ek naya mini-router (`authRouter`) initialize karta hai jo auth-specific HTTP requests ko group aur manage karega | Use: Neeche `.post()` routes define karne aur end me `src/app.js` ke liye export karne ke liye
const authRouter = Router();

// POST /api/auth/register
// `/register` sub-route par aane wali HTTP POST request ko `authController.registerUserController` function se link karta hai | Use: Jab bhi client `POST /api/auth/register` hit karega (kyunki `src/app.js` me `/api/auth` base path laga hai), toh user registration logic execute hoga
authRouter.post("/register", authController.registerUserController)

/**
 * Configured `authRouter` instance ko `src/app.js` me mount karne ke liye export karta hai.
 * @exports authRouter
 */
// Is `authRouter` ko doosri files me use karne ke liye expose karta hai | Use: `src/app.js` file me `const authRouter = require("./routes/auth.routes.js")` ke through import karke `app.use("/api/auth", authRouter)` me attach karne ke liye
module.exports = authRouter;