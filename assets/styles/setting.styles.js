import { COLORS } from "@/constants/colors";
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },


  /* -------- Sections -------- */ 
  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 12,
    marginLeft: 4,
  },

  /* -------- Setting Items -------- */
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
    gap: 12,
  },

  settingIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(255, 107, 0, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  dangerIconContainer: {
    backgroundColor: "rgba(211, 47, 47, 0.1)",
  },

  settingContent: {
    flex: 1,
  },

  settingLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 3,
  },

  settingDescription: {
    fontSize: 12,
    color: COLORS.textLight,
    lineHeight: 16,
  },

  /* -------- Danger Items -------- */
  dangerItem: {
    backgroundColor: "rgba(211, 47, 47, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(211, 47, 47, 0.1)",
  },
});
