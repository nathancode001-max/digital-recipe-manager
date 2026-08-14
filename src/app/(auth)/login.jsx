import loginTopImage from "@/assets/images/login_top_img.png";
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
import { useAlert } from "@/context/AlertContext";

import styles from "@/assets/styles/login.styles";
import Ionicons from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";


export default function LoginScreen() {
  const { login } = useAuth();
  const { showAlert } = useAlert();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  

  const handleLogin = async () => {
    if (!email || !password) {
      // Alert.alert(
      //   "Missing information",
      //   "Please enter your email and password."
      // );

      showAlert("Please enter your email and password.", "error");

      return;
    }

    try {
      setLoading(true);

      await login({
        email,
        password,
      });

      // setAlert({
      //   message: "Signin successfully!",
      //   type: "success",
      //   id: Date.now(),
      // });
      showAlert("Signin successfully!", "success");
      router.replace("/dashboard");

    } catch (error) {
      // Alert.alert(
      //   "Login failed",
      //   error.message
      // );
      showAlert(`Login failed: ${error.message}`, "error");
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

          <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}
            disabled={loading}>
            <Text style={styles.primaryButtonText}> {loading ? "Logging in..." : "Login"}</Text>
          </TouchableOpacity>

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
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}