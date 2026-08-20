import styles from "@/assets/styles/addRecipe.styles";
import NavigationHeader from "@/components/NavigationHeader";
import { COLORS } from "@/constants/colors";
import { useAlert } from "@/context/AlertContext";
import { Host, Picker } from "@expo/ui";
import Ionicons from "@react-native-vector-icons/ionicons";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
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
import useRecipes from "../../hooks/useRecipes";

const CATEGORIES = ["Breakfast", "Lunch", "Dinner", "Dessert", "Snacks", "Beverages"];
const DIFFICULTIES = [
  { label: "Easy", value: "easy" },
  { label: "Medium", value: "medium" },
  { label: "Hard", value: "hard" },
];

export default function CreateRecipeScreen() {
  const { id } = useLocalSearchParams();
  const { recipes, addRecipe, updateRecipe } = useRecipes();
  const recipeToEdit = recipes.find((recipe) => recipe.id === id);
  const isEditing = Boolean(recipeToEdit);
  const [recipeName, setRecipeName] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState([""]);
  const [instructions, setInstructions] = useState([""]);
  const [prepTime, setPrepTime] = useState(5);
  const [cookTime, setCookTime] = useState(5);
  const [recipeImage, setRecipeImage] = useState(null);
  const [showImageOptions, setShowImageOptions] = useState(false);
  const [difficulty, setDifficulty] = useState("");
  const [serves, setServes] = useState(1);
  const [isLoarding, setIsLoarding] = useState(false);

  const router = useRouter();
  const { showAlert } = useAlert();

  useEffect(() => {
    if (!recipeToEdit) {
      return;
    }

    const frame = requestAnimationFrame(() => {
      const details = recipeToEdit.details || [];
      const getDetail = (label, fallback) =>
        details.find((detail) => detail.label === label)?.value ?? fallback;

      setRecipeName(recipeToEdit.title || "");
      setCategory(recipeToEdit.type || "");
      setIngredients(recipeToEdit.ingredients?.length ? recipeToEdit.ingredients : [""]);
      setInstructions(recipeToEdit.instructions?.length ? recipeToEdit.instructions : [""]);
      setPrepTime(Number.parseInt(getDetail("Prep", 5), 10) || 5);
      setCookTime(Number.parseInt(getDetail("Cook", 5), 10) || 5);
      setDifficulty(getDetail("Level", ""));
      setServes(Number.parseInt(getDetail("Serves", 1), 10) || 1);
      setRecipeImage(recipeToEdit.image || null);
    });

    return () => cancelAnimationFrame(frame);
  }, [recipeToEdit]);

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

  const addInstruction = () => {
    setInstructions([...instructions, ""]);
  };

  const updateInstruction = (index, value) => {
    const newInstructions = [...instructions];
    newInstructions[index] = value;
    setInstructions(newInstructions);
  };

  const removeInstruction = (index) => {
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const handleSaveRecipe = async () => {
    // ==============================
    // VALIDATION
    // ==============================

    if (!recipeName.trim()) {
      // Alert.alert("Missing Title", "Please enter a recipe title.");
      showAlert("Please enter a recipe title.", "error");
      return;
    }

    if (!category) {
      // Alert.alert("Missing Type", "Please select a recipe type.");
      showAlert("Please select a recipe category.", "error");
      return;
    }

    if (!prepTime) {
      // Alert.alert("Missing Prep Time", "Please enter the preparation time.");
      showAlert("Please enter the preparation time.", "error");
      return;
    }

    if (!cookTime) {
      // Alert.alert("Missing Cook Time", "Please enter the cooking time.");
      showAlert("Please enter the cooking time.", "error");
      return;
    }

    if (!difficulty) {
      // Alert.alert("Missing Difficulty", "Please select the difficulty level.");
      showAlert("Please select the difficulty level.", "error");
      return;
    }

    if (!serves || serves < 1) {
      // Alert.alert("Missing Servings", "Please enter how many people it serves.");
      showAlert("Please enter how many people it serves.", "error");
      return;
    }

    if (
      !ingredients ||
      ingredients.length === 0 ||
      ingredients.every((item) => !item.trim())
    ) {
      // Alert.alert(
      //   "Missing Ingredients",
      //   "Please add at least one ingredient."
      // );
      showAlert("Please add at least one ingredient.", "error");
      return;
    }

    if (!instructions.some((instruction) => instruction.trim())) {
      // Alert.alert(
      //   "Missing Instructions",
      //   "Please add at least one instruction."
      // );
      showAlert("Please add at least one instruction.", "error");
      return;
    }

    // ==============================
    // SAVE RECIPE
    // ==============================

    try {
      const recipeData = {
        title: recipeName.trim(),
        type: category,

        details: [
          {
            icon: "time-outline",
            label: "Prep",
            value: `${prepTime}`,
          },
          {
            icon: "flame-outline",
            label: "Cook",
            value: `${cookTime}`,
          },
          {
            icon: "stats-chart-outline",
            label: "Level",
            value: difficulty,
          },
          {
            icon: "people-outline",
            label: "Serves",
            value: String(serves),
          },
        ],

        ingredients: ingredients.filter((ingredient) => ingredient.trim()),
        instructions: instructions
          .filter((instruction) => instruction.trim())
          .map((instruction) => instruction.trim()),
          
        image: recipeImage,
      };

      if (isEditing) {
        await updateRecipe(recipeToEdit.id, recipeData);
        showAlert("Recipe updated successfully.", "success");
      } else {
        await addRecipe(recipeData);
        showAlert("Recipe Saved successfully.", "success");
      }

      router.back();

    } catch (error) {
      console.log("Save recipe error:", error);

      showAlert(
        `Something went wrong while ${isEditing ? "updating" : "saving"} the recipe.`,
        "error"
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={COLORS.statusBarStyle} />
      <NavigationHeader title={isEditing ? "Edit Recipe" : "Add New Recipe"} />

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
            {instructions.map((instruction, index) => (
              <View key={index} style={styles.ingredientRow}>
                <TextInput
                  placeholder={`Step ${index + 1}, e.g. Boil the pasta...`}
                  value={instruction}
                  onChangeText={(value) => updateInstruction(index, value)}
                  multiline
                  style={[styles.input, styles.ingredientInput]}
                  placeholderTextColor={COLORS.textLight}
                />
                {instructions.length > 1 && (
                  <TouchableOpacity
                    onPress={() => removeInstruction(index)}
                    style={styles.removeButton}
                    accessibilityLabel={`Remove step ${index + 1}`}
                  >
                    <Ionicons name="close-circle" size={22} color={COLORS.textLight} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
            <TouchableOpacity
              onPress={addInstruction}
              activeOpacity={0.85}
              style={styles.addIngredientButton}
            >
              <Ionicons name="add" size={18} color={COLORS.primary} />
              <Text style={styles.addIngredientText}>Add instruction</Text>
            </TouchableOpacity>
          </View>

          {/* Time Inputs */}
          <View style={styles.timeRow}>
            <View style={[styles.section, styles.timeField]}>
              <Text style={styles.label}>Prep time</Text>
              <View style={styles.counter}>
                <TouchableOpacity
                  accessibilityLabel="Decrease prep time"
                  disabled={prepTime === 5}
                  onPress={() => setPrepTime((currentTime) => Math.max(5, currentTime - 5))}
                  style={[styles.counterButton, prepTime === 5 && styles.counterButtonDisabled]}
                >
                  <Ionicons name="remove" size={20} color={prepTime === 5 ? COLORS.textLight : COLORS.primary} />
                </TouchableOpacity>
                <Text style={styles.counterValue}>{prepTime} min</Text>
                <TouchableOpacity
                  accessibilityLabel="Increase prep time"
                  disabled={prepTime === 180}
                  onPress={() => setPrepTime((currentTime) => Math.min(180, currentTime + 5))}
                  style={[styles.counterButton, prepTime === 180 && styles.counterButtonDisabled]}
                >
                  <Ionicons name="add" size={20} color={prepTime === 180 ? COLORS.textLight : COLORS.primary} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={[styles.section, styles.timeField]}>
              <Text style={styles.label}>Cook time</Text>
              <View style={styles.counter}>
                <TouchableOpacity
                  accessibilityLabel="Decrease cook time"
                  disabled={cookTime === 5}
                  onPress={() => setCookTime((currentTime) => Math.max(5, currentTime - 5))}
                  style={[styles.counterButton, cookTime === 5 && styles.counterButtonDisabled]}
                >
                  <Ionicons name="remove" size={20} color={cookTime === 5 ? COLORS.textLight : COLORS.primary} />
                </TouchableOpacity>
                <Text style={styles.counterValue}>{cookTime} min</Text>
                <TouchableOpacity
                  accessibilityLabel="Increase cook time"
                  disabled={cookTime === 180}
                  onPress={() => setCookTime((currentTime) => Math.min(180, currentTime + 5))}
                  style={[styles.counterButton, cookTime === 180 && styles.counterButtonDisabled]}
                >
                  <Ionicons name="add" size={20} color={cookTime === 180 ? COLORS.textLight : COLORS.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Difficulty and servings */}
          <View style={styles.timeRow}>
            <View style={[styles.section, styles.timeField]}>
              <Text style={styles.label}>Difficulty</Text>
              <Host style={styles.pickerHost}>
                <Picker selectedValue={difficulty} onValueChange={setDifficulty}>
                  <Picker.Item label="Select difficulty" value="" />
                  {DIFFICULTIES.map((option) => (
                    <Picker.Item key={option.value} label={option.label} value={option.value} />
                  ))}
                </Picker>
              </Host>
            </View>
            <View style={[styles.section, styles.timeField]}>
              <Text style={styles.label}>Serves</Text>
              <View style={styles.counter}>
                <TouchableOpacity
                  accessibilityLabel="Decrease servings"
                  disabled={serves === 1}
                  onPress={() => setServes((currentServes) => Math.max(1, currentServes - 1))}
                  style={[styles.counterButton, serves === 1 && styles.counterButtonDisabled]}
                >
                  <Ionicons name="remove" size={20} color={serves === 1 ? COLORS.textLight : COLORS.primary} />
                </TouchableOpacity>
                <Text style={styles.counterValue}>{serves}</Text>
                <TouchableOpacity
                  accessibilityLabel="Increase servings"
                  disabled={serves === 20}
                  onPress={() => setServes((currentServes) => Math.min(20, currentServes + 1))}
                  style={[styles.counterButton, serves === 20 && styles.counterButtonDisabled]}
                >
                  <Ionicons name="add" size={20} color={serves === 20 ? COLORS.textLight : COLORS.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Save Button */}
          <TouchableOpacity onPress={handleSaveRecipe} activeOpacity={0.9} style={styles.saveButton}>
            <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.white} />
            <Text style={styles.saveButtonText}>
              {isEditing ? "Update recipe" : "Save recipe"}
            </Text>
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

