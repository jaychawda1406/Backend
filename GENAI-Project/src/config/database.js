/**
 * @file src/config/database.js
 * @description MongoDB Database Connection Configuration.
 * Yeh file Mongoose ki help se hamare backend ko MongoDB database se connect
 * karne ka logic handle karti hai. Isme ek async function `connectToDB` banaya
 * gaya hai jo `.env` file se `MONGO_URI` lekar connection establish karta hai,
 * aur phir is function ko export kiya jaata hai taaki `server.js` ise start kar sake.
 */

// Mongoose ODM library ko import karta hai jo Node.js aur MongoDB ke beech connection aur data modeling handle karta hai | Use: Neeche `mongoose.connect()` method ke through database se connect karne ke liye
const mongoose = require("mongoose")

/**
 * MongoDB database ke saath asynchronous connection establish karta hai.
 * @async
 * @function connectToDB
 * @returns {Promise<void>} Database connection complete hone par promise resolve karta hai.
 */
// Ek asynchronous function define karta hai jo database connection ka process handle karega (`async` isliye taaki andar `await` use kar sakein) | Use: Neeche export hokar root `server.js` file me `connectToDB()` ke roop me call hota hai
async function connectToDB() {
    // `try` block start karta hai taaki database connection ke dauran aane wale kisi bhi network ya authentication error ko safely handle kiya ja sake | Use: Connection fail hone par app ko achanak crash hone se bachane ke liye
    try {
        // `.env` file se `MONGO_URI` connection string lekar MongoDB se connect karta hai aur connection complete hone tak wait (`await`) karta hai | Use: `server.js` me `dotenv.config()` run hone ke baad `process.env.MONGO_URI` yahan access hota hai
        await mongoose.connect(process.env.MONGO_URI)
        // Agar MongoDB connection successfully establish ho jata hai, toh terminal me confirmation message print karta hai | Use: Console me verify karne ke liye ki database properly connect ho gaya hai
        console.log("Connected to Database")
    // Agar connection me koi dikkat aati hai (jaise galat MONGO_URI, internet issue, ya IP whitelist error), toh `catch` block us error ko pakadta hai | Use: Error ko gracefully handle karne ke liye
    } catch (error) {
        // Caught error ki poori details terminal me print karta hai taaki debugging aasaan ho sake | Use: Connection fail hone ka exact reason console me dekhne ke liye
        console.log(error)
    }
}

/**
 * `connectToDB` function ko doosri files me import karne ke liye export karta hai.
 * @exports connectToDB
 */
// Is `connectToDB` function ko doosri files me use karne ke liye expose karta hai | Use: Root `server.js` file me `const connectToDB = require("./src/config/database.js")` ke through import karke server startup par chalane ke liye
module.exports = connectToDB;