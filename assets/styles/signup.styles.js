import { COLORS } from "@/constants/colors";
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flexGrow: 1,
  },
  hero: {
    width: "100%",
    height: 350,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor: "rgba(0,0,0,0.18)",
  },
  heroContainer: {
    paddingHorizontal: 24,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
  },
  heroSubtitle: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 40,
  },

  /* ---------------- FORM ---------------- */

  formContainer: {
    width: "100%",
    marginTop: -5,
  },

  inputContainer: {
    marginTop: 10,
  },

  inputContent: {
    width: "100%",
    height: 72,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  inputLabel: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 5,
  },

  input: {
    flex: 1,
    minWidth: 0,
    height: 28,
    padding: 0,
    margin: 0,
    fontSize: 14,
    color: COLORS.text,
    marginLeft: 10,
  },

  /* ---------------- SIGN IN ---------------- */

  primaryButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 22,
  },
  footerText: {
    color: COLORS.textLight,
    fontSize: 14,
  },
  footerLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "700",
  },
});
