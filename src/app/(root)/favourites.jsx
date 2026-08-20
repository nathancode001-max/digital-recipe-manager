import styles from "@/assets/styles/favourites.styles";
import CustomHeader from "@/components/CustomHeader";
import FloatingAddButton from "@/components/FloatingAddButton";
import RecipeCard from "@/components/RecipeCard";
import { COLORS } from "@/constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";
import { FlatList, ScrollView, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useRecipes from "../../hooks/useRecipes";


export default function FavouritesScreen() {
  const { recipes } = useRecipes();
  const favoriteRecipes = recipes.filter((recipe) => recipe.isFavourite);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={COLORS.statusBarStyle} />
      <CustomHeader title="Favourites" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <View style={styles.headingWrap}>
          <Text style={styles.heading}>Your favorite picks</Text>
          <View style={styles.favoriteBadge}>
            <Ionicons name="heart" size={14} color={COLORS.white} />
            <Text style={styles.favoriteText}>{favoriteRecipes.length}</Text>
          </View>
        </View>

        <FlatList
          data={favoriteRecipes}
          keyExtractor={(item) => item.id + item.title}
          renderItem={({ item }) => <RecipeCard recipe={item} />}
          ListEmptyComponent={<Text style={styles.emptyText}>No favourite recipes yet.</Text>}
          contentContainerStyle={styles.listContent}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />

      </ScrollView>

      <FloatingAddButton />
    </SafeAreaView>
  );
}


