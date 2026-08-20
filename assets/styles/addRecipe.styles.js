import { COLORS } from "@/constants/colors";
import { StyleSheet } from "react-native";

export default StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 30,
    },
    container: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },

    // Image picker
    imagePicker: {
        borderWidth: 1.5,
        borderStyle: "dashed",
        borderColor: COLORS.border,
        borderRadius: 16,
        height: 190,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 24,
        backgroundColor: COLORS.background,
        overflow: "hidden",
    },
    pickedImage: {
        width: "100%",
        height: "100%",
    },
    imagePlaceholder: {
        alignItems: "center",
    },
    imagePlaceholderIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.card,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
    imagePlaceholderTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.text,
    },
    imagePlaceholderSubtitle: {
        fontSize: 12,
        color: COLORS.textLight,
        marginTop: 3,
    },

    // Sections / labels / inputs
    section: {
        marginBottom: 20,
    },
    label: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 14,
        color: COLORS.text,
        backgroundColor: COLORS.card,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: "top",
    },

    // Category chips
    chipRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 20,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    chipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    chipText: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },
    chipTextActive: {
        color: COLORS.white,
    },

    // Ingredients
    ingredientRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    ingredientInput: {
        flex: 1,
    },
    removeButton: {
        marginLeft: 8,
    },
    addIngredientButton: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.primary,
        marginTop: 2,
    },
    addIngredientText: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.primary,
    },

    // Time inputs
    timeRow: {
        flexDirection: "row",
        gap: 15,
    },
    timeField: {
        flex: 1,
    },
    pickerHost: {
        height: 48,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: COLORS.card,
    },
    counter: {
        height: 48,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingHorizontal: 6,
        backgroundColor: COLORS.card,
    },
    counterButton: {
        width: 36,
        height: 36,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8,
        backgroundColor: COLORS.background,
    },
    counterButtonDisabled: {
        opacity: 0.5,
    },
    counterValue: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.text,
    },

    // Save button
    saveButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: COLORS.primary,
        borderRadius: 14,
        paddingVertical: 16,
        marginTop: 4,
        marginBottom: 10,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
    },
    saveButtonText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: "700",
    },

    // Image source sheet
    sheetOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "flex-end",
    },
    sheet: {
        backgroundColor: COLORS.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 28,
    },
    sheetHandle: {
        width: 36,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.border,
        alignSelf: "center",
        marginBottom: 16,
    },
    sheetTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: COLORS.text,
        marginBottom: 14,
    },
    sheetOption: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.card,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 12,
        marginBottom: 10,
    },
    sheetOptionIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.background,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    sheetOptionText: {
        flex: 1,
    },
    sheetOptionTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.text,
    },
    sheetOptionSubtitle: {
        fontSize: 12,
        color: COLORS.textLight,
        marginTop: 1,
    },
    sheetCancel: {
        alignItems: "center",
        paddingVertical: 12,
        marginTop: 4,
    },
    sheetCancelText: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },
});