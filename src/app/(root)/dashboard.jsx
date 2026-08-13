import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
} from "react-native";

import { router } from "expo-router";

import useAuth from "../../hooks/useAuth";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DashboardScreen() {
    const {
        user,
        logout,
    } = useAuth();

    const handleLogout = async () => {
        await logout();

        router.replace("/login");
    };

    return (
        <SafeAreaView>

            <Text>
                Welcome {user?.username}
            </Text>

            <Text>
                {user?.email}
            </Text>

            <TouchableOpacity
                onPress={handleLogout}
            >
                <Text>Logout</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}
