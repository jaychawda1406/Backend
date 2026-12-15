import { useContext } from "react";
import { AuthContext } from "../auth.context.jsx";
import { register, login, logoutUser, getMe } from "../services/auth.api";

/*
 * ============================================================================
 * useAuth (Custom React Hook - Manager Layer)
 * ============================================================================
 * Purpose:
 * Ye hook hamare UI components (Login, Register, Navbar) ko clean rakhta hai.
 * Ye 'auth.api.js' (backend API calls) aur 'AuthContext' (global state) ke
 * beech ek bridge ka kaam karta hai taaki har page par baar-baar loading aur
 * user state update karne ka logic na likhna pade.
 */
export const useAuth = () => {
    // 1. AuthContext (Global Locker) se states aur setter functions nikalna
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;

    /*
     * 2. handleLogin:
     * Login form submit hone par chalega.
     * Flow: Loading chalu -> Backend API call -> Global user state update -> Loading band
     */
    const handleLogin = async ({ email, password }) => {
        setLoading(true); // Button par spinner/loading dikhane ke liye
        try {
            const data = await login({ email, password }); // Backend '/api/auth/login' ko request bhejega
            setUser(data.user); // Backend se aaye user data ko poore app me save karega
        } catch (err) {

        } finally {
            setLoading(false); // Response milne ke baad loading band
        }

    };

    /*
     * 3. handleRegister:
     * Naya account banane (Signup) ke liye chalega.
     * Register hone ke turant baad user ko logged-in state me daal deta hai.
     */
    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        try {
            const data = await register({ username, email, password }); // Backend '/api/auth/register' ko call
            setUser(data.user); // Naye registered user ka data global state me set
        } catch (err) {

        } finally {
            setLoading(false);
        }

    };

    /*
     * 4. handleLogout:
     * User ko logout karne ke liye chalega.
     * Backend se JWT cookie clear karwayega aur frontend se user data hatayega.
     */
    const handleLogout = async () => {
        setLoading(true);
        try {

            const data = await logoutUser(); // Backend '/api/auth/logout' ko call (token blacklist + cookie clear)
            setUser(null); // Global state me user ko wapas null kar dega
        } catch (err) {

        } finally {
            setLoading(false);
        }
    };

    /*
     * 5. Return Object:
     * UI components ko sirf itni hi cheezein chahiye.
     * Dhyan dein: setUser aur setLoading bahar nahi bhej rahe taaki UI directly
     * state na chhede, sirf in ready-made functions (handleLogin, etc.) ko use kare.
     */
    return { user, loading, handleLogin, handleLogout, handleRegister };
};