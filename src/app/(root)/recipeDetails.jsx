import styles from "@/assets/styles/recipeDetails.styles";
import NavigationHeader from "@/components/NavigationHeader";
import { COLORS } from "@/constants/colors";
import { useAlert } from "@/context/AlertContext";
import { formatDate } from "@/lib/utils";
import Ionicons from "@react-native-vector-icons/ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";
import useRecipes from "../../hooks/useRecipes";

export default function RecipeDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { recipes, toggleFavourite, deleteRecipe } = useRecipes();
  const router = useRouter();
  const { showAlert } = useAlert();
  const [activeTab, setActiveTab] = useState("Ingredients");
  const [checked, setChecked] = useState({});

  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <NavigationHeader title="Recipe Details" />
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Recipe not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const tabs = ["Ingredients", "Instructions"];

  const toggleCheck = (index) =>
    setChecked((prev) => ({ ...prev, [index]: !prev[index] }));

  const handleEdit = () => {
    router.push({
      pathname: "/addRecipe",
      params: { id: recipe.id },
    });
  };

  const handleDelete = () => {
    const deleteConfirmed = async () => {
      try {
        await deleteRecipe(recipe.id);
        showAlert("Recipe deleted successfully.", "success");
        router.replace("/recipes");
      } catch (error) {
        console.log("Delete recipe error:", error);
        showAlert("Unable to delete the recipe.", "error");
      }
    };

    if (Platform.OS === "web") {
      if (globalThis.confirm(`Are you sure you want to delete ${recipe.title}?`)) {
        deleteConfirmed();
      }
      return;
    }

    Alert.alert(
      "Delete recipe",
      `Are you sure you want to delete ${recipe.title}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: deleteConfirmed,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <NavigationHeader title={"Recipe Details"} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.heroWrap}>
          {recipe.image ? (
            <Image
              source={{ uri: recipe.image }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.heroPlaceholder}>
              <Ionicons name="restaurant" size={48} color={COLORS.primary} />
            </View>
          )}
          <LinearGradient
            colors={[
              "rgba(0,0,0,0.15)",
              "rgba(0,0,0,0)",
              "rgba(0,0,0,0)",
              "rgba(43,22,12,0.8)",
            ]}
            locations={[0, 0.3, 0.6, 1]}
            style={StyleSheet.absoluteFill}
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => toggleFavourite(recipe.id)}
            activeOpacity={0.85}
          >
            <Ionicons
              name={recipe.isFavourite ? "heart" : "heart-outline"}
              size={18}
              color={recipe.isFavourite ? COLORS.primary : COLORS.text}
            />
          </TouchableOpacity>

          <View style={styles.heroBottom}>
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>{recipe.type}</Text>
            </View>
            <Text style={styles.heroTitle}>{recipe.title}</Text>
          </View>
        </View>

        {/* Sheet overlapping up into the hero */}
        <View style={styles.sheet}>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <View style={styles.metaIcon}>
                <Ionicons name="calendar-outline" size={15} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.metaLabel}>Created</Text>
                <Text style={styles.metaValue}>{formatDate(recipe.createdAt)}</Text>
              </View>
            </View>

            {recipe.updatedAt ? (
              <>
                <View style={styles.metaDivider} />

                <View style={styles.metaItem}>
                  <View style={styles.metaIcon}>
                    <Ionicons name="create-outline" size={15} color={COLORS.primary} />
                  </View>
                  <View>
                    <Text style={styles.metaLabel}>Updated</Text>
                    <Text style={styles.metaValue}>{formatDate(recipe.updatedAt)}</Text>
                  </View>
                </View>
              </>
            ) : null}
          </View>

          <View style={styles.statsGrid}>
            {(recipe.details || []).map((detail) => (
              <View key={detail.label} style={styles.statChip}>
                <Ionicons name={detail.icon} size={17} color={COLORS.primary} />
                <Text style={styles.statValue}>{["Prep", "Cook"].includes(detail.label) ? `${detail.value}min` : `${detail.value}`}</Text>
                <Text style={styles.statLabel}>{detail.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.segmentedControl}>
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  activeOpacity={0.85}
                  style={[styles.segment, isActive && styles.segmentActive]}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      isActive && styles.segmentTextActive,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {activeTab === "Ingredients" ? (
            <View style={styles.listSection}>
              {(recipe.ingredients || []).map((item, index) => {
                const isChecked = !!checked[index];
                return (
                  <TouchableOpacity
                    key={item}
                    style={styles.ingredientRow}
                    activeOpacity={0.7}
                    onPress={() => toggleCheck(index)}
                  >
                    <View
                      style={[
                        styles.checkCircle,
                        isChecked && styles.checkCircleActive,
                      ]}
                    >
                      {isChecked && (
                        <Ionicons name="checkmark" size={12} color={COLORS.white} />
                      )}
                    </View>
                    <Text
                      style={[
                        styles.ingredientText,
                        isChecked && styles.ingredientTextChecked,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <View style={styles.listSection}>
              {(recipe.instructions || []).map((step, index) => (
                <View key={step} style={styles.stepRow}>
                  <View style={styles.stepBadge}>
                    <Text style={styles.stepBadgeText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.ctaWrap}>
        <TouchableOpacity
          style={[styles.ctaButton, styles.editButton]}
          onPress={handleEdit}
          activeOpacity={0.9}
        >
          <Ionicons name="create-outline" size={17} color={COLORS.white} />
          <Text style={styles.ctaText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.ctaButton, styles.deleteButton]}
          onPress={handleDelete}
          activeOpacity={0.9}
        >
          <Ionicons name="trash-outline" size={17} color={COLORS.white} />
          <Text style={styles.ctaText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

