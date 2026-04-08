
import { router } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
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
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      // Direct login without validation
      router.replace("/(tabs)/account");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView className="flex-1 bg-[#F8F9FA]">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1 }}
          >
            <View className="flex-1 px-6 justify-center items-center">
              <View className="mb-6 items-start w-full">
                <Text className="text-4xl font-LatoBold text-[#6d7178] mb-2">
                  Welcome back,
                </Text>
                <Text className="text-lg text-[#6d7178] leading-6 font-LatoRegular">
                  Please sign in to your account
                </Text>
              </View>

              <View className="border border-[#f4f3f3] rounded-3xl px-4 py-7 w-full max-w-sm">
                {error && (
                  <View className="bg-red-50 rounded-lg px-3 py-2.5 mb-4 border-l-4 border-red-600">
                    <Text className="text-red-600 text-sm font-LatoMedium">
                      {error}
                    </Text>
                  </View>
                )}

                <View className="mb-4 relative">
                  <TextInput
                    className={`bg-[#EBF1FF] rounded-lg px-4 py-3.5 text-base text-gray-700 font-LatoRegular ${emailFocused ? "border-2 border-[#56AD81] bg-white" : "border border-transparent"}`}
                    placeholder="Email"
                    placeholderTextColor="#9CA3AF"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!isLoading}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                  />
                </View>

                <View className="mb-8 relative">
                  <TextInput
                    className={`bg-[#EBF1FF] rounded-lg px-4 py-3.5 text-base text-gray-700 font-LatoRegular ${passwordFocused ? "border-2 border-[#56AD81] bg-white" : "border border-transparent"}`}
                    placeholder="Password"
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    editable={!isLoading}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                  />
                  <TouchableOpacity
                    className="absolute right-4 top-3 p-1"
                    onPress={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    <Text className="text-[#543592] font-LatoMedium text-xs">
                      {showPassword ? "Hide" : "Show"}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  className={`bg-[#3B9970] rounded-lg py-3 items-center justify-center ${isLoading ? "opacity-60" : ""}`}
                  onPress={handleLogin}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text className="text-white text-base font-LatoMedium">
                      Login
                    </Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => Alert.alert("Welcome")}
                >
                
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}
