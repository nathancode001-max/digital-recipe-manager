import foodImage from "@/assets/images/food_img.png";
import styles from "@/assets/styles/dashboard.styles";
import CustomHeader from "@/components/CustomHeader";
import FloatingAddButton from "@/components/FloatingAddButton";
import { COLORS } from "@/constants/colors";
import {
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";
const STATS = [
  {
    label: "Total Recipes",
    value: "24",
    icon: "book-outline",
    statBg: "#E8F5E9",
    InnerColor: COLORS.success,
  },
  {
    label: "Favourites",
    value: "8",
    icon: "heart",
    statBg: "#FFEBEE",
    InnerColor: COLORS.error,
  },
  {
    label: "Categories",
    value: "6",
    icon: "grid-outline",
    statBg: "#FFEBEE",
    InnerColor: COLORS.warning,
  },
];

const RECENT_RECIPES = [
  {
    id: "1",
    title: "Spaghetti Bolognese",
    image: "https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=400&q=80",
    cookTime: "40 min",
    cat: "Drink"
  },
  {
    id: "2",
    title: "Chicken Curry",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
    cookTime: "35 min",
    cat: "Lunch"
  },
  {
    id: "3",
    title: "Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
    cookTime: "15 min",
    cat: "other"

  },
  {
    id: "4",
    title: "Grilled Salmon",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
    cookTime: "25 min",
    cat: "Lunch"

  },
];
import { useRouter } from "expo-router";

export default function DashboardScreen() {
  const router = useRouter();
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
            <Text style={styles.greetingTitle}>Hi, nathaniel 👋</Text>
            <Text style={styles.greetingSubtitle}>
              Let's cook something amazing today!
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
          {STATS.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <View style={styles.statTextWrap}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <View style={[styles.statWrap, { backgroundColor: stat.statBg }]}>
                  <View style={[styles.statInnerWrap, { backgroundColor: stat.InnerColor }]}></View>
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recently added */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Added</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={() => router.push("/recipeDetails")}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={RECENT_RECIPES}
          numColumns={2}
          columnWrapperStyle={styles.recentGrid}
          scrollEnabled={false}
          renderItem={({ item: recipe }) => (
            <TouchableOpacity style={styles.recentCard} activeOpacity={0.85}>
              <View style={styles.recentImageWrap}>
                <Image
                  source={{ uri: recipe.image }}
                  style={styles.recentImage}
                  resizeMode="cover"
                />
                <View style={styles.cookTimeBadge}>
                    <Ionicons name="time-outline" size={13} color="#555454" />
                  <Text style={styles.cookTimeText}>
                    {recipe.cookTime}</Text>
                </View>
              </View>
              <View style={styles.recentInfoWrap}>
                <Text style={styles.recentLabel} numberOfLines={2}>
                  {recipe.title}
                </Text>
                <View style={styles.catWrap}>
                <Text style={styles.recentCat}>
                  {recipe.cat}
                </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />

      </ScrollView>

      <FloatingAddButton />
    </SafeAreaView>
  );
}
