import { COLORS } from "@/constants/colors";
import useRecipes from "@/hooks/useRecipes";
import { formatDate } from "@/lib/utils"; 
import Ionicons from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RecipeCard({ recipe }) {
  const { toggleFavourite } = useRecipes();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => router.push({ pathname: "/recipeDetails", params: { id: recipe.id } })}
    >
      <View style={styles.imageWrap}>
        {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.recipeImage} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder}>
              <Ionicons name="restaurant" size={30} color={COLORS.primary} />
          </View>
        )}
      </View>

      <View style={styles.cardContent}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{recipe.title}</Text>

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={(event) => {
              event.stopPropagation();
              toggleFavourite(recipe.id);
            }}
            activeOpacity={0.8}
          >
            <Ionicons
              name={recipe.isFavourite ? "heart" : "heart-outline"}
              size={18}
              color={recipe.isFavourite ? COLORS.primary : COLORS.textLight}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.metaRow}>
            <View style={{display: "flex", alignItems: "center", justifyContent: "center",flexDirection: "row", gap: 5}}>
                <Ionicons name="time-outline" size={13} color="#555454" />
            <Text style={styles.metaText}>{formatDate(recipe.createdAt)}</Text>
            </View>
          <View style={styles.tagWrap}>
            <Text style={styles.tagText}>{recipe.type}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    position: "relative",
  },
  imageWrap: {
    width: 62,
    height: 62,
    borderRadius: 16,
    overflow: "hidden",
    marginRight: 14,
    backgroundColor: "#F4F4F4",
  },
  recipeImage: {
    width: "100%",
    height: "100%",
  },
  imagePlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#FFF3EB",
    borderWidth: 1,
    borderColor: "rgba(255, 107, 0, 0.12)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  cardContent: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingRight: 28,
  },
  cardTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginRight: 12,
  },
  favoriteButton: {
    position: "absolute",
    top: -4,
    right: -6,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7F2",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: "600",
  },
  tagWrap: {
    backgroundColor: "#FFF3EB",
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
