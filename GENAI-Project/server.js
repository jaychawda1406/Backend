/*
  =============================================================================
  FILE: server.js (Backend Main Entry Point)
  OVERVIEW: Yeh hamare backend project ki main starting file hai. Jab hum 
  terminal me `nodemon server.js` run karte hain, toh sabse pehle yehi file 
  execute hoti hai. Is file ka main kaam environment variables load karna, 
  database connection establish karna, aur Express server ko live karna hai.
  =============================================================================
*/

// .env file ke secret variables (jaise DB_URI, API keys) ko process.env me load karta hai | Use: Poore project me jahan bhi `process.env` use hoga (jaise database.js me DB URL access karne ke liye), wahan yeh kaam aayega
require("dotenv").config()

// src/app.js file se configured Express `app` instance ko import karta hai | Use: Neeche `app.listen()` ke through server ko port par start karne ke liye use ho raha hai
const app = require("./src/app.js")

// src/config/database.js file se database connection wale function ko import karta hai | Use: Just next line me `connectToDB()` ko call karke database connect karne ke liye use ho raha hai
const connectToDB = require("./src/config/database.js")

// Imported function ko execute/call karta hai taaki server boot hote hi database (MongoDB) se connection ban jaye | Use: Backend aur Database ko aapas me link karne ke liye
connectToDB()


// Express server ko port 3000 par start karta hai taaki incoming API requests ko listen kar sake, aur server live hote hi callback function chala kar terminal me confirmation message print karta hai | Use: `http://localhost:3000` par backend ko run karne ke liye
app.listen(3000, () => {
    console.log("Server is running on port 3000");
})