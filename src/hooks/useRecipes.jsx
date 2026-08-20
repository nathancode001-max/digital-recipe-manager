import { useRecipeContext } from "../context/RecipeContext";

export default function useRecipes() {
    return useRecipeContext();
}