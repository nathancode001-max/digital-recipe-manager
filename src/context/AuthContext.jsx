import React, {
    createContext,
    useEffect,
    useState,
} from "react";

import {
    getSession,
} from "../lib/storage";

import {
    registerUser,
    loginUser,
    logoutUser,
} from "../lib/auth";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // ==========================================
    // Check existing session when app starts
    // ==========================================
    useEffect(() => {
        checkSession();
    }, []);

    const checkSession = async () => {
        try {
            const session = await getSession();

            if (session) {
                setUser(session);
            }
        } catch (error) {
            console.log("Session error:", error);
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // SIGNUP
    // ==========================================
    const signup = async ({
        username,
        email,
        password,
    }) => {
        const newUser = await registerUser({
            username,
            email,
            password,
        });

        setUser(newUser);

        return newUser;
    };
    // ==========================================
    // LOGIN
    // ==========================================
    const login = async ({
        email,
        password,
    }) => {
        const loggedInUser = await loginUser({
            email,
            password,
        });

        setUser(loggedInUser);

        return loggedInUser;
    };

    // ==========================================
    // LOGOUT
    // ==========================================
    const logout = async () => {
        await logoutUser();

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: !!user,
                signup,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}