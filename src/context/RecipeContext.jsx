// This connects those functions to React.

import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import useAuth from "../hooks/useAuth";

import {
    getRecipes,
    addRecipe as addRecipeService,
    updateRecipe as updateRecipeService,
    deleteRecipe as deleteRecipeService,
    toggleFavourite as toggleFavouriteService,
    clearAllRecipes as clearAllRecipesService,
} from "../services/recipeService";

const RecipeContext = createContext(null);

export function RecipeProvider({ children }) {
    const { user, loading: authLoading } = useAuth();

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);

    // ==========================================
    // LOAD RECIPES
    // ==========================================

    useEffect(() => {
        if (!authLoading && user) {
            loadRecipes();
        }

        if (!user) {
            setRecipes([]);
        }
    }, [user, authLoading]);

    const loadRecipes = async () => {
        try {
            setLoading(true);

            const data = await getRecipes(user.id);

            setRecipes(data);
        } catch (error) {
            console.log("Load recipes error:", error);
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // ADD
    // ==========================================

    const addRecipe = async (recipeData) => {
        const newRecipe = await addRecipeService({
            ...recipeData,
            userId: user.id,
        });

        setRecipes((current) => [
            ...current,
            newRecipe,
        ]);

        return newRecipe;
    };

    // ==========================================
    // UPDATE
    // ==========================================

    const updateRecipe = async (
        recipeId,
        updates
    ) => {
        const updatedRecipe =
            await updateRecipeService(
                recipeId,
                user.id,
                updates
            );

        setRecipes((current) =>
            current.map((recipe) =>
                recipe.id === recipeId
                    ? updatedRecipe
                    : recipe
            )
        );

        return updatedRecipe;
    };

    // ==========================================
    // DELETE
    // ==========================================

    const deleteRecipe = async (recipeId) => {
        await deleteRecipeService(
            recipeId,
            user.id
        );

        setRecipes((current) =>
            current.filter(
                (recipe) => recipe.id !== recipeId
            )
        );
    };

    // ==========================================
    // FAVOURITE
    // ==========================================

    const toggleFavourite = async (recipeId) => {
        const updatedRecipe =
            await toggleFavouriteService(
                recipeId,
                user.id
            );

        setRecipes((current) =>
            current.map((recipe) =>
                recipe.id === recipeId
                    ? updatedRecipe
                    : recipe
            )
        );
    };

    // ==========================================
    // CLEAR ALL
    // ==========================================

    const clearAllRecipes = async () => {
        await clearAllRecipesService(user.id);

        setRecipes([]);
    };

    return (
        <RecipeContext.Provider
            value={{
                recipes,
                loading,

                loadRecipes,
                addRecipe,
                updateRecipe,
                deleteRecipe,
                toggleFavourite,
                clearAllRecipes,
            }}
        >
            {children}
        </RecipeContext.Provider>
    );
}

export const useRecipeContext = () => {
    const context = useContext(RecipeContext);

    if (!context) {
        throw new Error(
            "useRecipeContext must be used inside RecipeProvider"
        );
    }

    return context;
};