/**
 * @file src/controllers/auth.controllers.js
 * @description Authentication Controller Logic.
 * Yeh file user authentication se jude core business logic ko handle karti hai.
 * Isme `registerUserController` function define kiya gaya hai jo incoming
 * registration data ko validate karta hai, duplicate user check karta hai,
 * password ko `bcryptjs` se hash karta hai, naya user document banata hai,
 * JWT token generate karke HTTP cookie me set karta hai, aur client ko
 * response return karta hai. Phir ise export kiya jaata hai taaki `auth.routes.js`
 * ise `/register` endpoint par use kar sake.
 */

// `src/models/user.model.js` se Mongoose `userModel` ko import karta hai taaki MongoDB ke `users` collection par queries (jaise `findOne`, new document creation) chala sakein | Use: Neeche user existence check karne aur naya user object create karne ke liye
const userModel = require("../models/user.model.js");

// `bcryptjs` library ko import karta hai jo plain-text passwords ko securely encrypt (hash) karne ke kaam aati hai | Use: Neeche `bcrypt.hash()` call karke user ka password safe format me convert karne ke liye
const bcrypt = require("bcryptjs");

// `jsonwebtoken` library ko import karta hai jo user authentication ke liye signed JWT tokens generate aur verify karti hai | Use: Neeche `jwt.sign()` se user ke liye session/auth token banane ke liye
const jwt = require("jsonwebtoken");

/**
 * Naye user ki registration request (`POST /api/auth/register`) ko handle karta hai.
 * @async
 * @function registerUserController
 * @param {import('express').Request} req - Express request object jisme client se aaya `req.body` data hota hai.
 * @param {import('express').Response} res - Express response object jo status code, cookies aur JSON reply bhejta hai.
 * @returns {Promise<import('express').Response>} JSON response with registration status aur user details.
 */
// POST /api/auth/register
// Ek asynchronous controller function define karta hai jo client ki registration request ko process karega (`async` isliye taaki database aur bcrypt ke `await` operations handle ho sakein) | Use: `src/routes/auth.routes.js` me `authRouter.post("/register", ...)` par attach hokar request execute karne ke liye
async function registerUserController(req, res) {
    // Client ke request body (`req.body`, jo `app.js` ke `express.json()` middleware se parse hokar aaya hai) se `username`, `email`, aur `password` fields ko destructure karke nikalta hai | Use: Neeche validation, database lookup, aur user creation me in values ko use karne ke liye
    const { username, email, password } = req.body;
    // Check karta hai ki kya teeno required fields (`username`, `email`, `password`) me se koi bhi empty, undefined, ya missing toh nahi hai | Use: Incomplete data ke saath registration process aage badhne se rokne ke liye
    if (!username || !email || !password) {
        // Agar koi bhi field missing hai, toh HTTP `400 Bad Request` status ke saath error JSON message return karta hai aur function yahin stop kar deta hai | Use: Client/frontend ko batane ke liye ki saari fields bharna zaroori hai
        return res.status(400).json({
            // Response JSON object ke andar error message property set karta hai | Use: Frontend par user ko validation error dikhane ke liye
            message: "All fields are required"
        })
    }

    // MongoDB ke `users` collection me `$or` operator ka use karke search (`findOne`) karta hai ki kya is `username` YA is `email` se koi user pehle se registered hai | Use: Duplicate accounts banne se pehle database me existing record verify karne ke liye
    const isUserAlreadyExists = await userModel.findOne({
        // `$or` array me dono conditions (`username` match ya `email` match) pass karta hai taaki dono me se ek bhi milne par document return ho | Use: Unique constraint check karne ke liye
        $or: [{ username }, { email }]
    })

    // Check karta hai ki agar `isUserAlreadyExists` me koi existing user document mila hai (yaani user pehle se exist karta hai) | Use: Duplicate registration request ko block karne ke liye
    if (isUserAlreadyExists) {
        // User already registered hone par HTTP `400 Bad Request` status aur error message return karke execution yahin rok deta hai | Use: Client ko inform karne ke liye ki yeh username ya email pehle se liya ja chuka hai
        return res.status(400).json({
            // Duplicate user error ka descriptive message bhejta hai | Use: Frontend par conflict error display karne ke liye
            message: "User already exists with username or email"
        })
    }
    // User ke plain-text `password` ko `10` salt rounds ke saath asynchronously hash (encrypt) karta hai taaki original password kabhi directly store na ho | Use: Security ke liye hashed password string (`hash`) generate karne ke liye jo neeche `userModel` me pass hogi
    const hash = await bcrypt.hash(password, 10);
    // `userModel` ka use karke ek naya Mongoose user document instance memory me create karta hai jisme original password ki jagah hashed password store hota hai | Use: Naye user ka data structure aur `_id` generate karne ke liye (Note: database me permanently save karne ke liye iske baad `await user.save()` bhi call kiya jaata hai)
    const user = new userModel({
        // Naye user document me `username` field set karta hai | Use: User ki identity store karne ke liye
        username,
        // Naye user document me `email` field set karta hai | Use: User ka email store karne ke liye
        email,
        // Naye user document ki `password` field me plain password ki jagah encrypted `hash` value assign karta hai | Use: Password ko secure rakhne ke liye
        password: hash
    })
    // User ke `id` (`user._id`) aur `username` ko payload bana kar `.env` ke `JWT_SECRET` ki help se ek signed JWT token generate karta hai jo `"1d"` (1 din) baad expire hoga | Use: User ko logged-in rakhne aur future protected routes par authenticate karne ke liye
    const token = jwt.sign(
        // Token ke payload me user ki unique MongoDB `_id` aur `username` embed karta hai | Use: Baad me token decode karke user ko pehchanne ke liye
        { id: user._id, username: user.username },
        // `.env` file se secret signing key (`JWT_SECRET`) leta hai jisse token tamper-proof banta hai | Use: Token ko cryptographically sign aur verify karne ke liye
        process.env.JWT_SECRET,
        // Token ki validity duration `"1d"` (24 hours) set karta hai | Use: Security ke liye token ko ek din baad automatically expire karne ke liye
        { expiresIn: "1d" }
    )
    // Generated JWT `token` ko `"token"` naam ki HTTP cookie ke roop me response me attach karta hai | Use: Client/browser ke cookies me token automatically store karwane ke liye taaki har agli request me token saath jaye
    res.cookie("token", token)
    // HTTP `200 OK` status ke saath success message aur newly created user ki non-sensitive details (bina password ke) JSON response me return karta hai | Use: Frontend/Postman ko confirmation aur user profile info dene ke liye
    return res.status(200).json({
        // Registration complete hone ka confirmation message bhejta hai | Use: Client side par success toast/message dikhane ke liye
        message: "User Registered Successfully",
        // Response me safe user object bhejta hai (security ke liye `password` field exclude rakhi gayi hai) | Use: Frontend state me user ka data store karne ke liye
        user: {
            // MongoDB dwara generate ki gayi user ki unique `_id` return karta hai | Use: Frontend par user ID reference ke liye
            id: user._id,
            // Registered user ka `username` return karta hai | Use: UI par username display karne ke liye
            username: user.username,
            // Registered user ka `email` return karta hai | Use: UI par email display karne ke liye
            email: user.email
        }
    })
}




/**
 * Authentication controller functions ko routes file me use karne ke liye export karta hai.
 * @exports {Object}
 */
// `registerUserController` ko ek object ke andar wrap karke export karta hai taaki future me aur controllers (jaise `loginUserController`) bhi aasaani se add ho sakein | Use: `src/routes/auth.routes.js` me `authController.registerUserController` ke roop me access karne ke liye
module.exports = {
    // `registerUserController` function ko exported object ki property banata hai | Use: Route handler me function reference pass karne ke liye
    registerUserController
};