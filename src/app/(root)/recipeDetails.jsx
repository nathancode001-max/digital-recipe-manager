import { COLORS } from "@/constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import NavigationHeader from "@/components/NavigationHeader";
import styles from "@/assets/styles/recipeDetails.styles"; 

const recipe = {
  title: "Creamy Alfredo Pasta",
  type: "Dinner",
  rating: "4.8",
  reviews: "120 reviews",
  image:
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
  details: [
    { icon: "time-outline", label: "Prep", value: "25m" },
    { icon: "flame-outline", label: "Cook", value: "30m" },
    { icon: "stats-chart-outline", label: "Level", value: "Easy" },
    { icon: "people-outline", label: "Serves", value: "2" },
  ],
  ingredients: [
    "200g fettuccine pasta",
    "1 tbsp olive oil",
    "2 cloves garlic, minced",
    "1 cup heavy cream",
    "1/2 cup grated Parmesan cheese",
  ],
  instructions: [
    "Boil the fettuccine in salted water until al dente, then drain and set aside.",
    "Warm olive oil in a skillet and sauté the garlic until fragrant.",
    "Pour in the heavy cream and simmer gently for 2 to 3 minutes.",
    "Stir in the Parmesan cheese until the sauce becomes smooth and creamy.",
    "Combine the pasta with the sauce, toss well, and serve immediately.",
  ],
};

export default function RecipeDetailsScreen() {
  const [activeTab, setActiveTab] = useState("Ingredients");
  const [saved, setSaved] = useState(false);
  const [checked, setChecked] = useState({});

  const tabs = ["Ingredients", "Instructions"];

  const toggleCheck = (index) =>
    setChecked((prev) => ({ ...prev, [index]: !prev[index] }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <NavigationHeader title={"Recipe Details"} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.heroWrap}>
          <Image
            source={{ uri: recipe.image }}
            style={styles.heroImage}
            resizeMode="cover"
          />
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
            onPress={() => setSaved((s) => !s)}
            activeOpacity={0.85}
          >
            <Ionicons
              name={saved ? "heart" : "heart-outline"}
              size={18}
              color={saved ? COLORS.primary : COLORS.text}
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
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={15} color={COLORS.primary} />
            <Text style={styles.ratingValue}>{recipe.rating}</Text>
            <Text style={styles.ratingCount}>({recipe.reviews})</Text>
          </View>

          <View style={styles.statsGrid}>
            {recipe.details.map((detail) => (
              <View key={detail.label} style={styles.statChip}>
                <Ionicons name={detail.icon} size={17} color={COLORS.primary} />
                <Text style={styles.statValue}>{detail.value}</Text>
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
              {recipe.ingredients.map((item, index) => {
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
              {recipe.instructions.map((step, index) => (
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
        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.9}>
          <Ionicons name="trash" size={17} color={COLORS.white} />
          <Text style={styles.ctaText}>Start cooking</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

