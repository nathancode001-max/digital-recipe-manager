// This file handles the actual recipe operations.

import AsyncStorage from "@react-native-async-storage/async-storage";

const RECIPES_KEY = "@recipe_manager_recipes";

const getAllRecipes = async () => {
    const data = await AsyncStorage.getItem(RECIPES_KEY);

    return data ? JSON.parse(data) : [];
};

const saveAllRecipes = async (recipes) => {
    await AsyncStorage.setItem(
        RECIPES_KEY,
        JSON.stringify(recipes)
    );
};

// ==========================================
// GET USER RECIPES
// ==========================================

export const getRecipes = async (userId) => {
    const recipes = await getAllRecipes();

    return recipes.filter(
        (recipe) => recipe.userId === userId
    );
};

// ==========================================
// GET SINGLE RECIPE
// ==========================================

export const getRecipe = async (recipeId, userId) => {
    const recipes = await getAllRecipes();

    return (
        recipes.find(
            (recipe) =>
                recipe.id === recipeId &&
                recipe.userId === userId
        ) || null
    );
};

// ==========================================
// ADD RECIPE
// ==========================================

export const addRecipe = async ({
    userId,
    title,
    type,
    details,
    ingredients,
    instructions,
    image = null,
}) => {
    const recipes = await getAllRecipes();

    const newRecipe = {
        id:
            Date.now().toString() +
            Math.random().toString(36).substring(2),

        userId,

        title: title.trim(),

        type,

        createdAt: new Date().toISOString(),

        updatedAt: new Date().toISOString(),

        isFavourite: false,

        image,

        details,

        ingredients,

        instructions,
    };

    const updatedRecipes = [
        ...recipes,
        newRecipe,
    ];

    await saveAllRecipes(updatedRecipes);

    return newRecipe;
};

// ==========================================
// UPDATE RECIPE
// ==========================================

export const updateRecipe = async (
    recipeId,
    userId,
    updates
) => {
    const recipes = await getAllRecipes();

    const recipeIndex = recipes.findIndex(
        (recipe) =>
            recipe.id === recipeId &&
            recipe.userId === userId
    );

    if (recipeIndex === -1) {
        throw new Error("Recipe not found.");
    }

    recipes[recipeIndex] = {
        ...recipes[recipeIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
    };

    await saveAllRecipes(recipes);

    return recipes[recipeIndex];
};

// ==========================================
// DELETE RECIPE
// ==========================================

export const deleteRecipe = async (
    recipeId,
    userId
) => {
    const recipes = await getAllRecipes();

    const recipeExists = recipes.some(
        (recipe) =>
            recipe.id === recipeId &&
            recipe.userId === userId
    );

    if (!recipeExists) {
        throw new Error("Recipe not found.");
    }

    const updatedRecipes = recipes.filter(
        (recipe) =>
            !(
                recipe.id === recipeId &&
                recipe.userId === userId
            )
    );

    await saveAllRecipes(updatedRecipes);
};

// ==========================================
// TOGGLE FAVOURITE
// ==========================================

export const toggleFavourite = async (
    recipeId,
    userId
) => {
    const recipes = await getAllRecipes();

    const recipeIndex = recipes.findIndex(
        (recipe) =>
            recipe.id === recipeId &&
            recipe.userId === userId
    );

    if (recipeIndex === -1) {
        throw new Error("Recipe not found.");
    }

    recipes[recipeIndex].isFavourite =
        !recipes[recipeIndex].isFavourite;

    recipes[recipeIndex].updatedAt =
        new Date().toISOString();

    await saveAllRecipes(recipes);

    return recipes[recipeIndex];
};

// ==========================================
// DELETE ALL USER RECIPES
// ==========================================

export const clearAllRecipes = async (userId) => {
    const recipes = await getAllRecipes();

    const updatedRecipes = recipes.filter(
        (recipe) => recipe.userId !== userId
    );

    await saveAllRecipes(updatedRecipes);
};