import { useState, createContext } from "react";

/*
 * 1. AuthContext (Global Data Box):
 * createContext() se hum ek central store/channel bana rahe hain jisse poore app me
 * bina props pass kiye (prop drilling ke bina) authentication data share ho sake.
 * Ise export kiya hai taaki baaki components (Login, Register, Navbar) useContext(AuthContext) se data nikal sakein.
 */
export const AuthContext = createContext();

/*
 * 2. AuthProvider (Data Supply Karne Wala Wrapper):
 * Ye component poore <App /> ko wrap karega (main.jsx ya App.jsx me).
 * { children } ka matlab hai iske andar aane wale saare pages aur components.
 */
export const AuthProvider = ({ children }) => {
    // user: Logged-in user ka data store karega (shuru me null kyunki koi login nahi hai)
    const [user, setUser] = useState(null);

    // loading: API calls (login, register, get-me) ke waqt spinner/loading dikhane ke liye (true/false)
    const [loading, setLoading] = useState(false);

    /*
     * 3. AuthContext.Provider (Broadcast):
     * 'value' prop me jo bhi cheezein daali hain (user, setUser, loading, setLoading),
     * wo ab {children} ke andar ke har component ko directly mil jayengi.
     */
    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
            {children}
        </AuthContext.Provider>
    );
};