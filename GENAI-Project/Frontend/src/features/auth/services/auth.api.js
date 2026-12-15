import axios from "axios" //frontend se backend layer ko connect karne ke liye use hota hai

const api = axios.create({ // yeh jo do line hai woh 4 functions me repetetive hai toh uska ek axios.create kar ke instance bana diya phir axios.post,put,delete,get ki jagah api.post.get etc likha.
    baseURL: "http://localhost:3000",
    withCredentials: true //hamari API cookie me bhi save kar rahi hai but jab axios se kaam karte hai toh woh by default nahi karta so hame yeh line add karni padti hai.
})

// User ko register karwane ke liye 3 cheezen chaiye username,email,password. uska function banana hai aur ise as a object lenge.
export async function register({ username, email, password }) {
    try { //Koi bhi error(server,internet etc etc) aaye toh use handle karne ke liye 
        const response = await api.post("/api/auth/register", {
            username,
            email,
            password
        })
        return response.data //agar data aai toh use return kardenge
    } catch (err) {
        console.log(err);
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post("/api/auth/login", {
            email, password
        },)
        return response.data
    } catch (err) {
        console.log(err)
    }
}

export async function logoutUser() {
    try {
        const response = await api.get("/api/auth/logout")
        return response.data

    } catch (error) {
        console.log(error)
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me")
        return response.data

    } catch (error) {
        console.log(error)
    }
}