import loginTopImage from "@/assets/images/login_top_img.png";
import { COLORS } from "@/constants/colors";
import {
    ImageBackground,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

import styles from "@/assets/styles/login.styles";
import Ionicons from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";

export default function LoginScreen() {
  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <ImageBackground source={loginTopImage} style={styles.hero} resizeMode="cover">
          <View style={styles.heroOverlay} />
        </ImageBackground>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue your recipe journey.</Text>

          <View style={styles.formContainer}>

            {/* Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={styles.inputContent}>
                <Ionicons name="mail-outline" size={18} color={COLORS.textLight} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor={COLORS.textLight}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.inputContent}>
                <Ionicons name="lock-closed-outline" size={18} color={COLORS.textLight} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor={COLORS.textLight}
                  secureTextEntry
                />

              </View>
            </View>
          </View>

          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Sign In</Text>
          </Pressable>

          <TouchableOpacity
            style={styles.footerRow}
            onPress={() => {
              router.push("/(auth)/signup");
            }}
          >
            <Text style={styles.footerText}>New here?</Text>
            <Text style={styles.footerLink}>Create an account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

// styles moved to `assets/styles/login.styles.js`