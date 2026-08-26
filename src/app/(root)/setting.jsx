import styles from '@/assets/styles/setting.styles'
import NavigationHeader from "@/components/NavigationHeader"
import { COLORS } from '@/constants/colors'
import Ionicons from '@react-native-vector-icons/ionicons'
import { router } from "expo-router"
import { useState } from 'react'
import { Alert, Platform, Pressable, ScrollView, Switch, Text, View } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"
import { useAlert } from "../../context/AlertContext"
import { useRecipeContext } from "../../context/RecipeContext"
import useAuth from "../../hooks/useAuth"

export default function SettingScreen() {
    const [autoSaveEnabled, setAutoSaveEnabled] = useState(true)
    const [notificationsEnabled, setNotificationsEnabled] = useState(true)
        const {
            user,
            logout,
        } = useAuth();
    const { clearAllRecipes } = useRecipeContext();
    const { showAlert } = useAlert();

    const confirmAction = (title, message, onConfirm) => {
        if (Platform.OS === "web") {
            if (globalThis.confirm(`${title}\n\n${message}`)) {
                onConfirm();
            }
            return;
        }

        Alert.alert(title, message, [
            { text: "Cancel", style: "cancel" },
            { text: "Confirm", style: "destructive", onPress: onConfirm },
        ]);
    };

    const handleLogout = () => {
        confirmAction("Logout", "Are you sure you want to logout?", () => {
            logout();
            router.replace("/login");
        });
    }

    const handleClearAllData = () => {
        if (!user) {
            return;
        }

        confirmAction(
            "Clear All Data",
            "Are you sure you want to delete all of your recipes? This cannot be undone.",
            async () => {
                try {
                    await clearAllRecipes();
                    showAlert("All of your recipes have been deleted.", "success");
                } catch {
                    showAlert("Unable to clear your recipes. Please try again.", "error");
                }
            }
        );
    }

    const handleChangePassword = () => {
        // TODO: Implement change password logic
        showAlert("This feature will be available soon!", "success");
    }

    const handleStorageUsage = () => {
        // TODO: Implement storage usage logic
        showAlert("This feature will be available soon!", "success");
    }

    const handleExportRecipe = () => {
        // TODO: Implement export recipe logic
        showAlert("This feature will be available soon!", "success");
    }

    const handleManageCat = () => {
        // TODO: Implement manage category logic
        showAlert("This feature will be available soon!", "success");
    }

    const handleAbout = () => {
        // TODO: Navigate to about screen
        showAlert("This feature will be available soon!", "success");
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <NavigationHeader title={"Settings"} />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >

                {/* Profile Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account</Text>

                    <Pressable style={styles.settingItem}>
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="person-circle"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>{user?.username || "User"}</Text>
                            <Text style={styles.settingDescription}>{user?.email || "user@example.com"}</Text>
                        </View>
                    </Pressable>

                    <Pressable style={styles.settingItem} onPress={handleChangePassword}>
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="lock-closed"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>Change Password</Text>
                            <Text style={styles.settingDescription}>Update your password</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
                    </Pressable>
                </View>

                {/* Data Management Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Data & Storage</Text>

                    <View style={styles.settingItem}>
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="save"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>Auto-Save</Text>
                            <Text style={styles.settingDescription}>Automatically save recipe changes</Text>
                        </View>
                        <Switch
                            value={autoSaveEnabled}
                            onValueChange={setAutoSaveEnabled}
                            trackColor={{ false: '#E8E8E8', true: COLORS.primary }}
                            thumbColor={COLORS.white}
                        />
                    </View>

                    <Pressable style={styles.settingItem} onPress={handleStorageUsage}>
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="download"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>Storage Usage</Text>
                            <Text style={styles.settingDescription}>View your data usage</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
                    </Pressable>

                    <Pressable style={styles.settingItem} onPress={handleExportRecipe}>
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="cloud-download"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>Export Recipes</Text>
                            <Text style={styles.settingDescription}>Download your recipes</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
                    </Pressable>
                </View>

                {/* App Preferences Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Preferences</Text>

                    <View style={styles.settingItem}>
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="notifications"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>Notifications</Text>
                            <Text style={styles.settingDescription}>Recipe reminders and updates</Text>
                        </View>
                        <Switch
                            value={notificationsEnabled}
                            onValueChange={setNotificationsEnabled}
                            trackColor={{ false: '#E8E8E8', true: COLORS.primary }}
                            thumbColor={COLORS.white}
                        />
                    </View>

                    <Pressable style={styles.settingItem} onPress={handleManageCat}>
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="filter"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>Manage Categories</Text>
                            <Text style={styles.settingDescription}>Add or remove recipe categories</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
                    </Pressable>
                </View>

                {/* About Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <Pressable
                        style={styles.settingItem}
                        onPress={handleAbout}
                    >
                        <View style={styles.settingIconContainer}>
                            <Ionicons
                                name="information-circle"
                                size={24}
                                color={COLORS.primary}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingLabel}>About</Text>
                            <Text style={styles.settingDescription}>App version and info</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
                    </Pressable>
                </View>

                {/* Danger Zone Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Danger Zone</Text>

                    <Pressable
                        style={[styles.settingItem, styles.dangerItem]}
                        onPress={handleClearAllData}
                    >
                        <View style={[styles.settingIconContainer, styles.dangerIconContainer]}>
                            <Ionicons
                                name="trash"
                                size={24}
                                color={COLORS.error}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={[styles.settingLabel, { color: COLORS.error }]}>
                                Clear All Data
                            </Text>
                            <Text style={[styles.settingDescription, { color: COLORS.textLight }]}>
                                Delete all recipes and reset app
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.error} />
                    </Pressable>

                    <Pressable
                        style={[styles.settingItem, styles.dangerItem]}
                        onPress={handleLogout}
                    >
                        <View style={[styles.settingIconContainer, styles.dangerIconContainer]}>
                            <Ionicons
                                name="log-out"
                                size={24}
                                color={COLORS.error}
                            />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={[styles.settingLabel, { color: COLORS.error }]}>
                                Logout
                            </Text>
                            <Text style={[styles.settingDescription, { color: COLORS.textLight }]}>
                                Sign out of your account
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.error} />
                    </Pressable>
                </View>



                {/* Footer Spacing */}
                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    )
}
