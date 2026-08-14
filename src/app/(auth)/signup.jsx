import signupTopImage from "@/assets/images/signup_top_img.png";
import { COLORS } from "@/constants/colors";
import {
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
import styles from "@/assets/styles/signup.styles";
import { useAlert } from "@/context/AlertContext";
import Ionicons from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";

export default function SignupScreen() {
  const { signup } = useAuth();
  const { showAlert } = useAlert();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!username || !email || !password) {
      showAlert("Please fill in all fields.", "error");

      return;
    }

    if (password.length < 6) {
      showAlert("Password must be at least 6 characters.", "error");

      return;
    }

    if (!email.includes("@")) {
      showAlert("Please enter a valid email.", "error");

      return;
    }

    try {
      setLoading(true);

      await signup({
        username,
        email,
        password,
      });

      showAlert("Account created successfully!", "success");
      router.replace("/dashboard");

    } catch (error) {
      showAlert(`Registration failed: ${error.message}`, "error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <KeyboardAvoidingView
      style={styles.safeArea}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <ImageBackground source={signupTopImage} style={styles.hero} resizeMode="cover">
          <View style={styles.heroOverlay} />
          <View style={styles.heroContainer}>
            <Text style={styles.heroTitle}>Create Your Account</Text>
            <Text style={styles.heroSubtitle}>Join the kitchen community and save your favorite recipes.</Text>
          </View>
        </ImageBackground>

        <View style={styles.content}>

          {/* Form */}
          <View style={styles.formContainer}>

            {/* Full Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <View style={styles.inputContent}>
                <Ionicons name="person-outline" size={18} color={COLORS.textLight} />
                <TextInput
                  style={styles.input}
                  placeholder="Your name"
                  placeholderTextColor={COLORS.textLight}
                  autoCapitalize="none"
                  value={username}
                  onChangeText={setUsername}
                />
              </View>
            </View>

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
                  value={email}
                  onChangeText={setEmail}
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
                  value={password}
                  onChangeText={setPassword}
                />

              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={handleSignup}
            disabled={loading}>
            <Text style={styles.primaryButtonText}>{loading
              ? "Creating account..."
              : "Create Account"}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.footerRow}
            onPress={() => {
              router.push("/(auth)/login");
            }}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <Text style={styles.footerLink}>Log in</Text>
          </TouchableOpacity>
        </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}