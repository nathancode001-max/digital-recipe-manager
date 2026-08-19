import { COLORS } from "@/constants/colors";
import {StyleSheet} from "react-native";


export default StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 32,
    },
    headingWrap: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 20,
        marginBottom: 18,
    },
    heading: {
        fontSize: 22,
        fontWeight: "700",
        color: COLORS.text,
    },
    favoriteBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.primary,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 6,
        gap: 4,
    },
    favoriteText: {
        color: COLORS.white,
        fontWeight: "700",
        fontSize: 12,
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        borderRadius: 18,
        padding: 14,
        marginBottom: 14,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 3,
    },
    imagePlaceholder: {
        width: 62,
        height: 62,
        borderRadius: 16,
        backgroundColor: "#FFF3EB",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 14,
    },
    cardBody: {
        flex: 1,
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.text,
        flex: 1,
        marginRight: 8,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
    },
    metaText: {
        fontSize: 12,
        color: COLORS.textLight,
        fontWeight: "600",
    },
    tagWrap: {
        backgroundColor: "#FFF4F4",
        borderRadius: 999,
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderWidth: 1,
        borderColor: "rgba(255, 107, 0, 0.12)",
    },
    tagText: {
        color: COLORS.primary,
        fontSize: 11,
        fontWeight: "700",
    },
});