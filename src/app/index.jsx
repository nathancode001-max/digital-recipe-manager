import React, { useEffect, useRef } from "react";
import {
  View,
  ImageBackground,
  Animated,
  StatusBar
} from "react-native";
import { router } from "expo-router";
import splashImage from "@/assets/images/splash_img.png";
import { COLORS } from "@/constants/colors";
import useAuth from "../hooks/useAuth";

export default function SplashScreen() {

  // ==========================================
  // Create an animated value for each dot.
  //
  // 0.3 = dim
  // 1   = fully visible
  // ==========================================
  const dot1 = useRef(new Animated.Value(0.3)).current;
  const dot2 = useRef(new Animated.Value(0.3)).current;
  const dot3 = useRef(new Animated.Value(0.3)).current;

  const {
    isAuthenticated,
    loading,
  } = useAuth();


  useEffect(() => {

    if (loading) return;
    // ==========================================
    // Function that controls the animation
    // of one dot.
    // ==========================================
    const animateDot = (dot, delay) => {

      return Animated.loop(
        Animated.sequence([

          // Wait before this dot starts
          Animated.delay(delay),

          // Fade in
          Animated.timing(dot, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),

          // Fade out
          Animated.timing(dot, {
            toValue: 0.3,
            duration: 400,
            useNativeDriver: true,
          }),

          // Wait before repeating
          Animated.delay(800),
        ])
      );
    };


    // ==========================================
    // Start the three animations.
    //
    // Each dot starts at a different time
    // so they animate one after another.
    // ==========================================
    const animation1 = animateDot(dot1, 0);
    const animation2 = animateDot(dot2, 200);
    const animation3 = animateDot(dot3, 400);

    animation1.start();
    animation2.start();
    animation3.start();


    // ==========================================
    // Keep the splash screen visible for
    // 2 seconds before moving to any screen.
    // ==========================================
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace("/dashboard");
      } else {
        router.replace("/login");
      }

    }, 2000);


    // ==========================================
    // Cleanup:
    //
    // Stop animations and cancel the timer
    // if the splash screen is removed.
    // ==========================================
    return () => {

      animation1.stop();
      animation2.stop();
      animation3.stop();

      clearTimeout(timer);

    };

  }, [loading, isAuthenticated]);


  return (
    <ImageBackground
      source={splashImage}
      resizeMode="cover"
      style={{
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
      }}
    >
    
      <StatusBar barStyle="#000000"/>


      {/* ==========================================
          Loading dots
          ========================================== */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 7,
          marginBottom: 50,
        }}
      >

        {/* Dot 1 */}
        <Animated.View
          style={{
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: COLORS.background,
            opacity: dot1,
          }}
        />

        {/* Dot 2 */}
        <Animated.View
          style={{
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: COLORS.background,
            opacity: dot2,
          }}
        />

        {/* Dot 3 */}
        <Animated.View
          style={{
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: COLORS.background,
            opacity: dot3,
          }}
        />

      </View>

    </ImageBackground>
  );
}