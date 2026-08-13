import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { COLORS } from "@/constants/colors";

export default function AlertBox({
  message,
  type = "success",
  duration = 3000,
  alertId,
}) {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!message || !alertId) {
      return;
    }

    // Reset animation every time a new alertId is received
    translateY.setValue(-100);
    opacity.setValue(0);

    // Drop down
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();

    // Hide after duration
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -100,
          duration: 400,
          useNativeDriver: true,
        }),

        Animated.timing(opacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }, duration);

    return () => {
      clearTimeout(timer);
    };
  }, [alertId, duration]);

  if (!message) {
    return null;
  }

  const alertColor =
    type === "error"
      ? COLORS.error
      : type === "warning"
        ? COLORS.warning
        : COLORS.success;

  const alertIcon =
    type === "error"
      ? "✕"
      : type === "warning"
        ? "!"
        : "✓";

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          opacity,
          borderLeftColor: alertColor,
        },
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: alertColor,
          },
        ]}
      >
        <Text style={styles.icon}>
          {alertIcon}
        </Text>
      </View>

      <Text style={styles.message}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",

    top: 45,

    left: 16,
    right: 16,

    minHeight: 58,

    backgroundColor: COLORS.white,

    borderRadius: 12,
    borderLeftWidth: 5,

    paddingHorizontal: 14,
    paddingVertical: 10,

    flexDirection: "row",
    alignItems: "center",

    zIndex: 9999,
    elevation: 8,

    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },

  iconContainer: {
    width: 28,
    height: 28,

    borderRadius: 14,

    justifyContent: "center",
    alignItems: "center",

    marginRight: 10,
  },

  icon: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },

  message: {
    flex: 1,

    color: COLORS.text,

    fontSize: 14,
    fontWeight: "500",

    lineHeight: 20,
  },
});