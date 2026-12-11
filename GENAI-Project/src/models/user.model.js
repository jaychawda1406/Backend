/**
 * @file src/models/user.model.js
 * @description MongoDB User Schema & Model Definition.
 * Yeh file Mongoose ki help se MongoDB ke `users` collection ka structure (schema)
 * aur validation rules define karti hai — jaise username, email, aur password.
 * Is schema se `userModel` create karke export kiya jaata hai taaki auth controllers
 * (`src/controllers/auth.controllers.js`) me user register aur login ke time database
 * operations (create, find, etc.) perform kiye ja sakein.
 */

// Mongoose library ko import karta hai jo MongoDB ke liye schemas aur models banane me kaam aati hai | Use: Neeche `new mongoose.Schema()` aur `mongoose.model()` methods access karne ke liye
const mongoose = require('mongoose');

/**
 * User document ka structure aur field-level validation rules define karne wala Mongoose schema.
 * @type {import('mongoose').Schema}
 */
// Ek naya Mongoose Schema create karta hai jo batata hai ki MongoDB ke `users` collection me har user document ka format aur rules kya honge | Use: Neeche `mongoose.model('users', userSchema)` me pass karke model banane ke liye
const userSchema = new mongoose.Schema({
    // User ke unique username ki field aur uske validation rules define karta hai | Use: Signup/register karte waqt user ka username store aur validate karne ke liye
    username: {
        // Batata hai ki username field me sirf text (String) data type hi store hoga | Use: Data type validation enforce karne ke liye
        type: String,
        // Ensure karta hai ki database me har user ka username unique ho, aur duplicate hone par custom error message return ho | Use: Ek hi username se multiple accounts banne se rokne ke liye
        unique: [true, "username already exists"],
        // Is field ko mandatory banata hai, yaani bina username ke user document save nahi hoga | Use: Required field validation ke liye
        required: true
    },
    // User ke email address ki field aur uske validation rules define karta hai | Use: Register aur login authentication me user ka email store aur check karne ke liye
    email: {
        // Batata hai ki email field ka data type String hoga | Use: Email ko text format me store karne ke liye
        type: String,
        // Database me duplicate emails ko block karta hai aur pehle se registered hone par custom error message deta hai | Use: Ek hi email ID se do accounts create hone se rokne ke liye
        unique: [true, "email already exists"],
        // Email field ko compulsory banata hai taaki har user ke paas valid email entry ho | Use: Mandatory field validation ke liye
        required: true,
    },
    // User ke password (usually hashed) ko store karne wali field define karta hai | Use: Authentication ke dauran password save aur verify karne ke liye
    password: {
        // Password ko String format me store karne ke liye data type set karta hai | Use: Hashed password string save karne ke liye
        type: String,
        // Password ko mandatory banata hai taaki bina password ke koi user create na ho sake | Use: Required field validation ke liye
        required: true
    },
})

/**
 * `users` collection ke saath CRUD operations perform karne ke liye Mongoose Model.
 * @type {import('mongoose').Model<any>}
 */
// `userSchema` ka use karke MongoDB ke `'users'` collection ke liye ek Model (`userModel`) banata hai | Use: Database me queries chalane (jaise `userModel.create()`, `userModel.findOne()`) ke liye
const userModel = mongoose.model('users', userSchema);

/**
 * `userModel` ko doosri files me database operations ke liye export karta hai.
 * @exports userModel
 */
// Is `userModel` ko project ki doosri files me use karne ke liye expose karta hai | Use: `src/controllers/auth.controllers.js` me import karke user register/login logic likhne ke liye
module.exports = userModel;