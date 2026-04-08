
import { router } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

/**
 * Index screen - Entry point of the app
 * Handles initial routing based on auth status
 */
export default function Index() {
  useEffect(() => {
    // Redirect to login page on app start
    router.replace("/(auth)/login");
  }, []);

  return <View style={{ flex: 1 }} />;
}
