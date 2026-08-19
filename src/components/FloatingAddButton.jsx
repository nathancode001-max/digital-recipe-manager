import { COLORS } from "@/constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function FloatingAddButton({ style, onPress }) {
  const handlePress = onPress ?? (() => router.push("/addRecipe"));

  return (
    <View pointerEvents="box-none" style={[styles.container, style]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handlePress}
        accessibilityLabel="Add recipe"
        style={styles.button}
      >
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 24,
    bottom: 28,
    zIndex: 20,
    elevation: 10,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 8,
  },
});
