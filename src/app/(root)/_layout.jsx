import { COLORS } from "@/constants/colors";
import { useAlert } from "@/context/AlertContext";
import Ionicons from "@react-native-vector-icons/ionicons";
import { router, usePathname } from "expo-router";
import { Drawer } from "expo-router/drawer";
import {
    Alert,
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import useAuth from "../../hooks/useAuth";
const appIcon = require("@/assets/images/icon.png");

export default function DrawerLayout() {
    const {
        user,
        logout,
    } = useAuth();

    const handleLogout = async () => {
        const confirmLogout = () => {
            logout();
            router.replace("/login");
        };

        if (Platform.OS === "web") {
            if (globalThis.confirm("Are you sure you want to logout?")) {
                confirmLogout();
            }
            return;
        }

        Alert.alert("Logout", "Are you sure you want to logout?", [
            { text: "Cancel", style: "cancel", },
            {
                text: "Logout", style: "destructive", onPress: confirmLogout,
            }
        ]);
    };



    return (
        <Drawer
            drawerContent={(props) => (
                <CustomDrawerContent
                    {...props}
                    user={user}
                    onLogout={handleLogout}
                />
            )}
            screenOptions={{
                headerShown: false,

                drawerStyle: {
                    backgroundColor: COLORS.background,
                    width: 300,
                    borderTopRightRadius: 28,
                    borderBottomRightRadius: 28,
                    overflow: "hidden",
                },

                drawerActiveTintColor: COLORS.primary,
                drawerInactiveTintColor: COLORS.text,

                drawerLabelStyle: {
                    fontSize: 15,
                    fontWeight: "600",
                },

                drawerItemStyle: {
                    borderRadius: 15,
                    marginHorizontal: 12,
                    marginVertical: 4,
                },

                drawerActiveBackgroundColor: "#FFF1E8",
            }}
        >
            <Drawer.Screen
                name="dashboard"
                options={{
                    drawerLabel: "Dashboard",
                    title: "Dashboard",

                    drawerIcon: ({ color, focused }) => (
                        <View
                            style={[
                                styles.iconBox,
                                focused && styles.activeIconBox,
                            ]}
                        >
                            <Ionicons
                                name={focused ? "home" : "home-outline"}
                                size={20}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />

            <Drawer.Screen
                name="recipes"
                options={{
                    drawerLabel: "My Recipes",
                    title: "My Recipes",

                    drawerIcon: ({ color, focused }) => (
                        <View
                            style={[
                                styles.iconBox,
                                focused && styles.activeIconBox,
                            ]}
                        >
                            <Ionicons
                                name={focused ? "book" : "book-outline"}
                                size={20}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />

            <Drawer.Screen
                name="favourites"
                options={{
                    drawerLabel: "Favourites",
                    title: "Favourites",

                    drawerIcon: ({ color, focused }) => (
                        <View
                            style={[
                                styles.iconBox,
                                focused && styles.activeIconBox,
                            ]}
                        >
                            <Ionicons
                                name={focused ? "heart" : "heart-outline"}
                                size={20}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />
        </Drawer>
    );
}


/* =========================================================
   CUSTOM DRAWER CONTENT
========================================================= */

function CustomDrawerContent({
    user,
    onLogout,
}) {
    const { showAlert } = useAlert();
    const firstLetter = user?.username
        ? user.username.charAt(0).toUpperCase()
        : "U";

    const handle_Help_and_Support = () => {
        // TODO: Implement change password logic
        showAlert("This feature will be available soon!", "success");
    }   

    return (
        <View style={styles.container}>

            {/* ================= USER HEADER ================= */}

            <View style={styles.header}>

                <View style={styles.userRow}>

                    {/* Avatar */}
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {firstLetter}
                        </Text>
                    </View>

                    {/* User information */}
                    <View style={styles.userInfo}>
                        <Text
                            style={styles.username}
                            numberOfLines={1}
                        >
                            {user?.username || "User"}
                        </Text>

                        <Text
                            style={styles.email}
                            numberOfLines={1}
                        >
                            {user?.email || "user@example.com"}
                        </Text>
                    </View>

                    {/* Settings */}
                    <TouchableOpacity
                        style={styles.settingsButton}
                        activeOpacity={0.7}
                        onPress={() => router.push("/setting")}
                    >
                        <Ionicons
                            name="settings-outline"
                            size={20}
                            color={COLORS.text}
                        />
                    </TouchableOpacity>

                </View>


                {/* ================= APP BRAND ================= */}

                <View style={styles.brandRow}>

                    <Image
                        source={appIcon}
                        style={styles.appIcon}
                    />

                    <View>
                        <Text style={styles.appName}>
                            Recipe Manager
                        </Text>

                        <Text style={styles.appSubtitle}>
                            Your personal cookbook
                        </Text>
                    </View>

                </View>

            </View>


            {/* ================= MENU ================= */}

            <View style={styles.navigationSection}>

                <Text style={styles.sectionTitle}>
                    MENU
                </Text>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.drawerScroll}
                >

                    {/* Dashboard */}
                    <DrawerMenuItem
                        label="Dashboard"
                        icon="home-outline"
                        activeIcon="home"
                        route="/dashboard"
                    />

                    {/* Recipes */}
                    <DrawerMenuItem
                        label="My Recipes"
                        icon="book-outline"
                        activeIcon="book"
                        route="/recipes"
                    />

                    {/* Favourites */}
                    <DrawerMenuItem
                        label="Favourites"
                        icon="heart-outline"
                        activeIcon="heart"
                        route="/favourites"
                    />

                </ScrollView>

            </View>


            {/* ================= FOOTER ================= */}

            <View style={styles.bottomSection}>

                <View style={styles.divider} />


                {/* Help */}
                <TouchableOpacity
                    style={styles.bottomItem}
                    activeOpacity={0.7}
                    onPress={handle_Help_and_Support}
                >
                    <View style={styles.bottomIcon}>
                        <Ionicons
                            name="help-circle-outline"
                            size={21}
                            color={COLORS.text}
                        />
                    </View>

                    <Text style={styles.bottomText}>
                        Help & Support
                    </Text>
                </TouchableOpacity>


                {/* Logout */}
                <TouchableOpacity
                    style={styles.logoutButton}
                    activeOpacity={0.75}
                    onPress={onLogout}
                >

                    <View style={styles.logoutIcon}>
                        <Ionicons
                            name="log-out-outline"
                            size={21}
                            color={COLORS.white}
                        />
                    </View>

                    <Text style={styles.logoutText}>
                        Logout
                    </Text>

                </TouchableOpacity>

            </View>

        </View>
    );
}


/* =========================================================
   MENU ITEM
========================================================= */

function DrawerMenuItem({
    label,
    icon,
    activeIcon,
    route,
}) {
    const pathname = usePathname();

    const isActive = pathname === route;

    return (
        <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => router.push(route)}
            style={[
                styles.menuItem,
                isActive && styles.menuItemActive,
            ]}
        >
            <View
                style={[
                    styles.menuIcon,
                    isActive && styles.menuIconActive,
                ]}
            >
                <Ionicons
                    name={isActive ? activeIcon : icon}
                    size={20}
                    color={
                        isActive
                            ? COLORS.primary
                            : COLORS.text
                    }
                />
            </View>

            <Text
                style={[
                    styles.menuText,
                    isActive && styles.menuTextActive,
                ]}
            >
                {label}
            </Text>

            {isActive && (
                <View style={styles.activeIndicator} />
            )}
        </TouchableOpacity>
    );
}


/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },


    /* ================= HEADER ================= */

    header: {
        paddingTop: 48,
        paddingHorizontal: 18,
        paddingBottom: 18,
    },

    userRow: {
        flexDirection: "row",
        alignItems: "center",
    },

    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.primary,
        alignItems: "center",
        justifyContent: "center",
    },

    avatarText: {
        color: "#FFFFFF",
        fontSize: 19,
        fontWeight: "700",
    },

    userInfo: {
        flex: 1,
        marginLeft: 12,
        marginRight: 8,
    },

    username: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: "700",
    },

    email: {
        color: COLORS.textLight,
        fontSize: 12,
        marginTop: 3,
    },

    settingsButton: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: "#F8EEE6",
        alignItems: "center",
        justifyContent: "center",
    },


    /* ================= BRAND ================= */

    brandRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 22,
        paddingTop: 17,
        borderTopWidth: 1,
        borderTopColor: "rgba(0,0,0,0.06)",
    },

    appIcon: {
        width: 38,
        height: 38,
        borderRadius: 11,
    },

    appName: {
        color: COLORS.text,
        fontSize: 14,
        fontWeight: "700",
        marginLeft: 10,
    },

    appSubtitle: {
        color: COLORS.textLight,
        fontSize: 11,
        marginLeft: 10,
        marginTop: 2,
    },


    /* ================= NAVIGATION ================= */

    navigationSection: {
        flex: 1,
    },

    sectionTitle: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1.2,
        color: COLORS.textLight,
        marginHorizontal: 20,
        marginBottom: 5,
    },

    drawerScroll: {
        paddingTop: 2,
        paddingBottom: 10,
    },

    menuItem: {
        height: 54,
        marginHorizontal: 12,
        marginVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 15,
        flexDirection: "row",
        alignItems: "center",
        position: "relative",
    },

    menuItemActive: {
        backgroundColor: "#FFF1E8",
    },

    menuIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },

    menuIconActive: {
        // backgroundColor: "#FFFFFF",
    },

    menuText: {
        flex: 1,
        marginLeft: 11,
        color: COLORS.text,
        fontSize: 14,
        fontWeight: "600",
    },

    menuTextActive: {
        color: COLORS.primary,
        fontWeight: "700",
    },

    activeIndicator: {
        width: 4,
        height: 22,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
        position: "absolute",
        right: 5,
    },


    /* ================= BOTTOM ================= */

    bottomSection: {
        paddingHorizontal: 12,
        paddingBottom: 22,
    },

    divider: {
        height: 1,
        backgroundColor: "rgba(0,0,0,0.06)",
        marginHorizontal: 8,
        marginBottom: 10,
    },

    bottomItem: {
        height: 48,
        borderRadius: 14,
        paddingHorizontal: 10,
        flexDirection: "row",
        alignItems: "center",
    },

    bottomIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },

    bottomText: {
        color: COLORS.text,
        fontSize: 14,
        fontWeight: "600",
        marginLeft: 11,
    },

    logoutButton: {
        height: 52,
        marginTop: 4,
        paddingHorizontal: 10,
        borderRadius: 15,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.error,
    },

    logoutIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        // backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    logoutText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: "700",
        marginLeft: 11,
    },

    iconBox: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },

    activeIconBox: {
        backgroundColor: "#FFFFFF",
    },
});