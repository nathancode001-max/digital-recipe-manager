import CustomHeader from "@/components/CustomHeader";
import FloatingAddButton from "@/components/FloatingAddButton";
import { COLORS } from "@/constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";
import { ScrollView, StatusBar, Text, TouchableOpacity, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "@/assets/styles/favourites.styles";
import RecipeCard from "@/components/RecipeCard";
import { RECIPES } from "../(root)/recipes";

const FAVORITES = RECIPES;


export default function FavouritesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={COLORS.statusBarStyle} />
      <CustomHeader title="Favourites" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <View style={styles.headingWrap}>
          <Text style={styles.heading}>Your favorite picks</Text>
          <View style={styles.favoriteBadge}>
            <Ionicons name="heart" size={14} color={COLORS.white} />
            <Text style={styles.favoriteText}>{FAVORITES.length}</Text>
          </View>
        </View>

        <FlatList
          data={FAVORITES}
          keyExtractor={(item) => item.id + item.title}
          renderItem={({ item }) => <RecipeCard recipe={item} />}
          contentContainerStyle={styles.listContent}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />

      </ScrollView>

      <FloatingAddButton />
    </SafeAreaView>
  );
}


