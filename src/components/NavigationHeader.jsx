import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "@/constants/colors";

export default function NavigationHeader({ title }) {

  const router = useRouter();

  return (
    <View style={styles.header}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color={COLORS.text} />
      </Pressable>
      <Text style={[styles.title, { color: COLORS.text }]}>{title}</Text>
      <View style={styles.backButton} /> 
    </View>
  );
}


const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
});