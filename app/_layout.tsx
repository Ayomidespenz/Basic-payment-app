
// import { AuthProvider } from "@/contexts/AuthContext";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StatusBar } from "react-native";
import { cssInterop } from "react-native-css-interop";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

cssInterop(SafeAreaView, { className: "style" });

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Lato-Black": require("../assets/fonts/Lato/Lato-Black.ttf"),
    "Lato-Bold": require("../assets/fonts/Lato/Lato-Bold.ttf"),
    "Lato-Light": require("../assets/fonts/Lato/Lato-Light.ttf"),
    "Lato-Medium": require("../assets/fonts/Lato/Lato-Medium.ttf"),
    "Lato-Regular": require("../assets/fonts/Lato/Lato-Regular.ttf"),
    "Lato-Semibold": require("../assets/fonts/Lato/Lato-Semibold.ttf"),
    "Lato-Hairline": require("../assets/fonts/Lato/Lato-Hairline.ttf"),
    "Lato-Heavy": require("../assets/fonts/Lato/Lato-Heavy.ttf"),
    "Lato-Thin": require("../assets/fonts/Lato/Lato-Thin.ttf"),
    "Lato-Italic": require("../assets/fonts/Lato/Lato-Italic.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#A853B1" />
      {/* <AuthProvider> */}
        
                <Stack
                  screenOptions={{
                    headerShown: false,
                  }}
                >
                  <Stack.Screen name="index" />
                  {/* <Stack.Screen name="(onboarding)" /> */}
                  <Stack.Screen name="(auth)" />
                  <Stack.Screen name="(tabs)" />
                </Stack>
          
      
      {/* </AuthProvider> */}
    </SafeAreaProvider>
  );
}

