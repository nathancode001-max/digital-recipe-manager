import foodImage from "@/assets/images/food_img.png";
import styles from "@/assets/styles/dashboard.styles";
import CustomHeader from "@/components/CustomHeader";
import FloatingAddButton from "@/components/FloatingAddButton";
import { COLORS } from "@/constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useAuth from "../../hooks/useAuth";
import useRecipes from "../../hooks/useRecipes";

const STATS = [
  {
    label: "Total Recipes",
    icon: "book-outline",
    statBg: "#E8F5E9",
    InnerColor: COLORS.success,
  },
  {
    label: "Favourites",
    icon: "heart",
    statBg: "#FFEBEE",
    InnerColor: COLORS.error,
  },
  {
    label: "Categories",
    icon: "grid-outline",
    statBg: "#FFEBEE",
    InnerColor: COLORS.warning,
  },
];
export default function DashboardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { recipes } = useRecipes();
  const favouriteCount = recipes.filter((recipe) => recipe.isFavourite).length;
  const categoryCount = new Set(recipes.map((recipe) => recipe.type).filter(Boolean)).size;
  const recentRecipes = [...recipes]
    .sort((firstRecipe, secondRecipe) =>
      new Date(secondRecipe.createdAt) - new Date(firstRecipe.createdAt)
    )
    .slice(0, 4);

  const statValues = [recipes.length, favouriteCount, categoryCount];
  
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* <StatusBar barStyle={COLORS.statusBarStyle} /> */}
      {/* Custom header */}
      <CustomHeader title="Dashboard" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Greeting banner */}
        <View style={styles.greetingCard}>
          <View style={styles.greetingTextWrap}>
            <Text style={styles.greetingTitle}>Hi, {user?.username} 👋</Text>
            <Text style={styles.greetingSubtitle}>
              Let&apos;s cook something amazing today!
            </Text>

            {/* <TouchableOpacity style={styles.recipeButton}>
              <Text style={styles.primaryButtonText}>
                add recipe
              </Text>             
            </TouchableOpacity> */}
            
          </View>
          <Image source={foodImage} style={styles.greetingImage} />
        </View>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          {STATS.map((stat, index) => (
            <View key={stat.label} style={styles.statCard}>
              <View style={styles.statTextWrap}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <View style={[styles.statWrap, { backgroundColor: stat.statBg }]}>
                  <View style={[styles.statInnerWrap, { backgroundColor: stat.InnerColor }]}></View>
                </View>
                <Text style={styles.statValue}>{statValues[index]}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recently added */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Added</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={() => router.push("/recipes")}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={recentRecipes}
          style={styles.recentList}
          contentContainerStyle={styles.recentListContent}
          numColumns={2}
          columnWrapperStyle={styles.recentGrid}
          scrollEnabled={false}
          renderItem={({ item: recipe }) => (
            <TouchableOpacity style={styles.recentCard} activeOpacity={0.85}>
              <View style={styles.recentImageWrap}>
                {recipe.image ? (
                  <Image
                    source={{ uri: recipe.image }}
                    style={styles.recentImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Ionicons name="restaurant" size={30} color={COLORS.primary} />
                  </View>
                )}
                <View style={styles.cookTimeBadge}>
                    <Ionicons name="time-outline" size={13} color="#555454" />
                  <Text style={styles.cookTimeText}>
                    {`${recipe.details?.find((detail) => detail.label === "Cook")?.value || "-"}min`}
                    </Text>
                </View>
              </View>
              <View style={styles.recentInfoWrap}>
                <Text style={styles.recentLabel} numberOfLines={2}>
                  {recipe.title}
                </Text>
                <View style={styles.catWrap}>
                <Text style={styles.recentCat}>
                  {recipe.type}
                </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyRecentList}>
              <Ionicons name="restaurant-outline" size={28} color={COLORS.primary} />
              <Text style={styles.emptyRecentTitle}>No recipes yet</Text>
              <Text style={styles.emptyRecentText}>
                Add your first recipe to see it here.
              </Text>
            </View>
          }
          keyExtractor={(item) => item.id}
        />

      </ScrollView>

      <FloatingAddButton />
    </SafeAreaView>
  );
}
