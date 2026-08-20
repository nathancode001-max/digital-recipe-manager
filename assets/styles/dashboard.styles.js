import { COLORS } from "@/constants/colors";
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    flexGrow: 1,
  },

  /* ---------------- GREETING ---------------- */

  greetingCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  greetingTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  greetingTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
  },
  greetingSubtitle: {
    color: COLORS.white,
    fontSize: 14,
    opacity: 0.95,
    lineHeight: 20,
  },
  greetingImage: {
    width: 100,
    height: 90,
    borderColor: "rgba(255,255,255,0.35)",
  },

  /* ---------------- STATS ---------------- */

  statsGrid: {
    flexDirection: "row",
    marginTop: 18,
    gap: 5,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingVertical: 10,
    paddingLeft: 10,
  },
  statWrap: {
    height: 10, 
    borderRadius: 12,
    marginRight: 12,
    overflow: "hidden",
  },
  statInnerWrap: {
    width: 50,
    height: "100%"
  },
  statTextWrap: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
  },

  /* ---------------- RECENTLY ADDED ---------------- */

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 28,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },
  viewAll: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  recentGrid: {
    gap: 14,
    justifyContent: "space-between",
  },
  recentList: {
    flex: 1,
  },
  recentListContent: {
    flexGrow: 1,
  },
  emptyRecentList: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  emptyRecentTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
    marginTop: 8,
  },
  emptyRecentText: {
    color: COLORS.textLight,
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
  },
  recentCard: {
    flex: 1,
    maxWidth: "48%",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 14
  },
  recentImageWrap: {
    position: "relative",
    width: "100%",
    height: 160,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: COLORS.card,
  },
  recentImage: {
    width: "100%",
    height: 160,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  imagePlaceholder: {
    width: "100%",
    height: 160,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF3EB",
  },
  cookTimeBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
    display: "flex",
    flexDirection: "row"
  },
  cookTimeText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.text,
    paddingLeft: 2
  },
  recentInfoWrap: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  recentLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 4,
    lineHeight: 18,
  },
  recentCat: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
    letterSpacing: 0.2,
  },
  catWrap: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "#FFF0F2",
    borderWidth: 1,
    borderColor: "rgba(255, 107, 129, 0.18)",
    marginTop: 2,
    overflow: "hidden",
  },
});
