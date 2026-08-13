import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS_KEY = "@recipe_manager_users";
const SESSION_KEY = "@recipe_manager_session";

// ==============================
// Get all registered users
// ==============================
export const getUsers = async () => {
    try {
        const data = await AsyncStorage.getItem(USERS_KEY);

        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.log("Get users error:", error);
        return [];
    }
};

// ==============================
// Save users
// ==============================
export const saveUsers = async (users) => {
    try {
        await AsyncStorage.setItem(
            USERS_KEY,
            JSON.stringify(users)
        );
    } catch (error) {
        console.log("Save users error:", error);
        throw error;
    }
};

// ==============================
// Get current session
// ==============================
export const getSession = async () => {
    try {
        const data = await AsyncStorage.getItem(SESSION_KEY);

        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.log("Get session error:", error);
        return null;
    }
};

// ==============================
// Save current session
// ==============================
export const saveSession = async (user) => {
    try {
        await AsyncStorage.setItem(
            SESSION_KEY,
            JSON.stringify(user)
        );
    } catch (error) {
        console.log("Save session error:", error);
        throw error;
    }
};

// ==============================
// Remove current session
// ==============================
export const removeSession = async () => {
    try {
        await AsyncStorage.removeItem(SESSION_KEY);
    } catch (error) {
        console.log("Remove session error:", error);
        throw error;
    }
};