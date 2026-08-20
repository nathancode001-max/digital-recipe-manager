import styles from "@/assets/styles/recipes.styles";
import CustomHeader from "@/components/CustomHeader";
import FloatingAddButton from "@/components/FloatingAddButton";
import RecipeCard from "@/components/RecipeCard";
import { COLORS } from "@/constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { FlatList, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import useRecipes from "../../hooks/useRecipes";


const CATEGORIES = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Snacks", "Beverages"];

const normalizeText = (value) => String(value ?? "").trim().toLowerCase();

export default function RecipesScreen() {

  const { recipes } = useRecipes();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = normalizeText(recipe.title).includes(normalizeText(searchQuery));
    const matchesCategory =
      selectedCategory === "All" || normalizeText(recipe.type) === normalizeText(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={COLORS.statusBarStyle} />
      <CustomHeader title="My Recipes" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color={COLORS.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search recipes..."
            placeholderTextColor={COLORS.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Category Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContainer}
          scrollEventThrottle={16}
        >
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}

        </ScrollView>
        <FlatList
          data={filteredRecipes}
          keyExtractor={(item) => item.id + item.title}
          renderItem={({ item }) => <RecipeCard recipe={item} />}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              {recipes.length === 0 ? "No recipes yet." : "No recipes match your search."}
            </Text>
          }
          contentContainerStyle={styles.listContent}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </ScrollView>

      <FloatingAddButton />
    </SafeAreaView>
  );
}


