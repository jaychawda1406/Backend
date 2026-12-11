/**
 * @file src/app.js
 * @description Express Application Setup & Middleware Configuration.
 * Yeh file hamare backend ka main Express app create aur configure karti hai.
 * Isme global middlewares (jaise JSON body parser) aur API routers (jaise
 * `/api/auth`) ko mount kiya jaata hai, aur phir configured `app` ko export
 * kiya jaata hai taaki root `server.js` file ise port par run kar sake.
 */

// Express framework ko import karta hai jo HTTP requests aur routing handle karta hai | Use: Neeche `express()` se app instance banane aur `express.json()` middleware access karne ke liye
const express = require("express");

// `src/routes/auth.routes.js` se authentication routes (register, login, etc.) ko import karta hai | Use: Neeche `app.use("/api/auth", authRouter)` me base path ke saath attach karne ke liye
const authRouter = require("./routes/auth.routes.js");

/** @type {import("express").Express} */
// Express application ka main instance initialize karta hai | Use: Middlewares aur routes register karne ke liye, aur end me `server.js` ke liye export karne ke liye
const app = express();


// Built-in middleware register karta hai jo incoming HTTP requests ke JSON body data ko parse karke `req.body` me convert karta hai | Use: Jab bhi frontend ya Postman se JSON data aayega, controllers me `req.body` access karne ke liye
app.use(express.json())

// `/api/auth` base URL path par `authRouter` ko mount/link karta hai | Use: Jab bhi koi `/api/auth/...` endpoint hit hoga, request automatically `auth.routes.js` ke andar forward ho jayegi
app.use("/api/auth", authRouter);

/**
 * Configured Express application instance ko export karta hai.
 * @exports app
 */
// Is configured `app` object ko doosri files me use karne ke liye expose karta hai | Use: Root `server.js` file me `const app = require("./src/app.js")` ke through import karke `app.listen(3000)` chalane ke liye
module.exports = app;