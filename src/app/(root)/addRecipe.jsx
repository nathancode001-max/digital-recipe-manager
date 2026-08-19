import NavigationHeader from "@/components/NavigationHeader";
import { COLORS } from "@/constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "@/assets/styles/addRecipe.styles";
const CATEGORIES = ["Breakfast", "Lunch", "Dinner", "Dessert", "Snacks", "Beverages"];

export default function CreateRecipeScreen() {
  const [recipeName, setRecipeName] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState([""]);
  const [instructions, setInstructions] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [recipeImage, setRecipeImage] = useState(null);
  const [showImageOptions, setShowImageOptions] = useState(false);

  const handleTakePhoto = async () => {
    setShowImageOptions(false);

    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Camera access needed",
        "Enable camera access in your device settings to take a photo."
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setRecipeImage(result.assets[0].uri);
    }
  };

  const handleChooseFromLibrary = async () => {
    setShowImageOptions(false);

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setRecipeImage(result.assets[0].uri);
    }
  };

  const addIngredient = () => {
    setIngredients([...ingredients, ""]);
  };

  const updateIngredient = (index, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const removeIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const saveRecipe = () => {
    // TODO: Implement recipe save logic
    console.log({
      recipeName,
      category,
      ingredients: ingredients.filter((ing) => ing.trim() !== ""),
      instructions,
      prepTime,
      cookTime,
      recipeImage,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={COLORS.statusBarStyle} />
      <NavigationHeader title={"Add New Recipe"} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.container}>
          {/* Image Picker */}
          <TouchableOpacity
            onPress={() => setShowImageOptions(true)}
            activeOpacity={0.8}
            style={styles.imagePicker} 
          >
            {recipeImage ? (
              <Image source={{ uri: recipeImage }} style={styles.pickedImage} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <View style={styles.imagePlaceholderIcon}>
                  <Ionicons name="camera-outline" size={26} color={COLORS.primary} />
                </View>
                <Text style={styles.imagePlaceholderTitle}>Add recipe photo</Text>
                <Text style={styles.imagePlaceholderSubtitle}>Tap to choose from your library</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Recipe Name */}
          <View style={styles.section}>
            <Text style={styles.label}>Recipe name</Text>
            <TextInput
              placeholder="e.g. Creamy Alfredo Pasta"
              value={recipeName}
              onChangeText={setRecipeName}
              style={styles.input}
              placeholderTextColor={COLORS.textLight}
            />
          </View>

          {/* Category */}
          <View style={styles.section}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.chipRow}>
              {CATEGORIES.map((cat) => {
                const isActive = category === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setCategory(isActive ? "" : cat)}
                    activeOpacity={0.85}
                    style={[styles.chip, isActive && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Ingredients */}
          <View style={styles.section}>
            <Text style={styles.label}>Ingredients</Text>
            {ingredients.map((ingredient, index) => (
              <View key={index} style={styles.ingredientRow}>
                <TextInput
                  placeholder="e.g. 2 cups flour"
                  value={ingredient}
                  onChangeText={(value) => updateIngredient(index, value)}
                  style={[styles.input, styles.ingredientInput]}
                  placeholderTextColor={COLORS.textLight}
                />
                {ingredients.length > 1 && (
                  <TouchableOpacity
                    onPress={() => removeIngredient(index)}
                    style={styles.removeButton}
                  >
                    <Ionicons name="close-circle" size={22} color={COLORS.textLight} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
            <TouchableOpacity
              onPress={addIngredient}
              activeOpacity={0.85}
              style={styles.addIngredientButton}
            >
              <Ionicons name="add" size={18} color={COLORS.primary} />
              <Text style={styles.addIngredientText}>Add ingredient</Text>
            </TouchableOpacity>
          </View>

          {/* Instructions */}
          <View style={styles.section}>
            <Text style={styles.label}>Instructions</Text>
            <TextInput
              placeholder="Step by step cooking instructions..."
              value={instructions}
              onChangeText={setInstructions}
              multiline
              numberOfLines={4}
              style={[styles.input, styles.textArea]}
              placeholderTextColor={COLORS.textLight}
            />
          </View>

          {/* Time Inputs */}
          <View style={styles.timeRow}>
            <View style={[styles.section, styles.timeField]}>
              <Text style={styles.label}>Prep time</Text>
              <TextInput
                placeholder="e.g. 20 min"
                value={prepTime}
                onChangeText={setPrepTime}
                style={styles.input}
                placeholderTextColor={COLORS.textLight}
              />
            </View>
            <View style={[styles.section, styles.timeField]}>
              <Text style={styles.label}>Cook time</Text>
              <TextInput
                placeholder="e.g. 30 min"
                value={cookTime}
                onChangeText={setCookTime}
                style={styles.input}
                placeholderTextColor={COLORS.textLight}
              />
            </View>
          </View>

          {/* Save Button */}
          <TouchableOpacity onPress={saveRecipe} activeOpacity={0.9} style={styles.saveButton}>
            <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.white} />
            <Text style={styles.saveButtonText}>Save recipe</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={showImageOptions}
        transparent
        animationType="fade"
        onRequestClose={() => setShowImageOptions(false)}
      >
        <Pressable
          style={styles.sheetOverlay}
          onPress={() => setShowImageOptions(false)}
        >
          <Pressable style={styles.sheet} onPress={() => { }}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Add recipe photo</Text>

            <TouchableOpacity
              onPress={handleTakePhoto}
              activeOpacity={0.85}
              style={styles.sheetOption}
            >
              <View style={styles.sheetOptionIcon}>
                <Ionicons name="camera-outline" size={20} color={COLORS.primary} />
              </View>
              <View style={styles.sheetOptionText}>
                <Text style={styles.sheetOptionTitle}>Take photo</Text>
                <Text style={styles.sheetOptionSubtitle}>Use your camera</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleChooseFromLibrary}
              activeOpacity={0.85}
              style={styles.sheetOption}
            >
              <View style={styles.sheetOptionIcon}>
                <Ionicons name="images-outline" size={20} color={COLORS.primary} />
              </View>
              <View style={styles.sheetOptionText}>
                <Text style={styles.sheetOptionTitle}>Choose from library</Text>
                <Text style={styles.sheetOptionSubtitle}>Pick an existing photo</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowImageOptions(false)}
              activeOpacity={0.85}
              style={styles.sheetCancel}
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

