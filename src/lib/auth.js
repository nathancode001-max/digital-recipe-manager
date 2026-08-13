import * as Crypto from "expo-crypto";

import {
    getUsers,
    saveUsers,
    saveSession,
    removeSession,
} from "./storage";

// ==========================================
// Hash password
// ==========================================
const hashPassword = async (password) => {
    return await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        password
    );
};

// ==========================================
// Generate user ID
// ==========================================
const generateUserId = () => {
    return (
        Date.now().toString() +
        Math.random().toString(36).substring(2)
    );
};

// ==========================================
// REGISTER
// ==========================================
export const registerUser = async ({
    username,
    email,
    password,
}) => {
    const users = await getUsers();

    const normalizedUsername = username.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Check existing email
    const existingEmail = users.find(
        (user) => user.email === normalizedEmail
    );

    if (existingEmail) {
        throw new Error(
            "An account with this email already exists."
        );
    }

    // Check existing username
    const existingUsername = users.find(
        (user) =>
            user.username.toLowerCase() ===
            normalizedUsername.toLowerCase()
    );

    if (existingUsername) {
        throw new Error(
            "This username is already taken."
        );
    }

    const hashedPassword = await hashPassword(password);

    const newUser = {
        id: generateUserId(),
        username: normalizedUsername,
        email: normalizedEmail,
        password: hashedPassword,
        createdAt: new Date().toISOString(),
    };

    const updatedUsers = [
        ...users,
        newUser,
    ];

    await saveUsers(updatedUsers);

    // Create session
    const sessionUser = {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
    };

    await saveSession(sessionUser);

    return sessionUser;
};

// ==========================================
// LOGIN
// ==========================================
export const loginUser = async ({
    email,
    password,
}) => {
    const users = await getUsers();

    const normalizedEmail = email.trim().toLowerCase();

    const user = users.find(
        (user) => user.email === normalizedEmail
    );

    if (!user) {
        throw new Error(
            "Invalid email or password."
        );
    }

    const hashedPassword = await hashPassword(password);

    if (user.password !== hashedPassword) {
        throw new Error(
            "Invalid email or password."
        );
    }

    const sessionUser = {
        id: user.id,
        username: user.username,
        email: user.email,
    };

    await saveSession(sessionUser);

    return sessionUser;
};

// ==========================================
// LOGOUT
// ==========================================
export const logoutUser = async () => {
    await removeSession();
};