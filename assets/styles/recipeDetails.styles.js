import { COLORS } from "@/constants/colors";
import { StyleSheet } from "react-native";

const HERO_HEIGHT = 300;

export default StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        paddingBottom: 110, // room for the sticky CTA
    },

    // Hero
    heroWrap: {
        height: HERO_HEIGHT,
        width: "100%",
    },
    heroImage: {
        width: "100%",
        height: "100%",
        position: "absolute",
    },
    heroPlaceholder: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFF3EB",
    },
    saveButton: {
        position: "absolute",
        top: 16,
        right: 16,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.white,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    heroBottom: {
        position: "absolute",
        left: 20,
        right: 20,
        bottom: 34, // leaves room for the sheet's rounded overlap
    },
    typeBadge: {
        alignSelf: "flex-start",
        backgroundColor: COLORS.primary,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 3,
        marginBottom: 8,
    },
    typeBadgeText: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.white,
    },
    heroTitle: {
        fontSize: 26,
        fontWeight: "700",
        color: COLORS.white,
        lineHeight: 30,
    },

    // Sheet
    sheet: {
        backgroundColor: COLORS.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -20,
        paddingHorizontal: 18,
        paddingTop: 20,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: 18,
        paddingHorizontal: 12,
        paddingVertical: 11,
    },
    metaItem: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    metaIcon: {
        width: 30,
        height: 30,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLORS.background,
    },
    metaLabel: {
        fontSize: 10,
        fontWeight: "600",
        color: COLORS.textLight,
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    metaValue: {
        fontSize: 12,
        fontWeight: "700",
        color: COLORS.textLight,
    },
    metaDivider: {
        width: 1,
        height: 30,
        backgroundColor: COLORS.border,
        marginHorizontal: 8,
    },

    statsGrid: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    statChip: {
        flex: 1,
        marginHorizontal: 3,
        backgroundColor: COLORS.card,
        borderRadius: 14,
        paddingVertical: 10,
        alignItems: "center",
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    statValue: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.text,
        marginTop: 5,
    },
    statLabel: {
        fontSize: 10,
        color: COLORS.textLight,
        marginTop: 1,
    },

    segmentedControl: {
        flexDirection: "row",
        backgroundColor: COLORS.card,
        borderRadius: 14,
        padding: 4,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    segment: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 9,
        borderRadius: 11,
    },
    segmentActive: {
        backgroundColor: COLORS.primary,
    },
    segmentText: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.textLight,
    },
    segmentTextActive: {
        color: COLORS.white,
    },

    listSection: {
        paddingBottom: 8,
    },
    emptyState: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    emptyStateText: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.textLight,
    },

    // Ingredients
    ingredientRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    checkCircle: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 1.5,
        borderColor: COLORS.primary,
        marginRight: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    checkCircleActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    ingredientText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        flex: 1,
    },
    ingredientTextChecked: {
        color: COLORS.textLight,
        textDecorationLine: "line-through",
    },

    // Instructions
    stepRow: {
        flexDirection: "row",
        marginBottom: 16,
    },
    stepBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.primary,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    stepBadgeText: {
        fontSize: 12,
        fontWeight: "700",
        color: COLORS.white,
    },
    stepText: {
        flex: 1,
        fontSize: 14,
        lineHeight: 21,
        color: COLORS.textSecondary,
        paddingTop: 2,
    },

    // Sticky CTA
    ctaWrap: {
        position: "absolute",
        left: 18,
        right: 18,
        bottom: 18,
        flexDirection: "row",
        gap: 10,
    },
    ctaButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: COLORS.error,
        borderRadius: 16,
        paddingVertical: 15,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
    },
    editButton: {
        backgroundColor: COLORS.primary,
    },
    deleteButton: {
        backgroundColor: COLORS.error,
    },
    ctaText: {
        fontSize: 15,
        fontWeight: "700",
        color: COLORS.white,
    },
});