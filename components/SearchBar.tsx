import { icons } from "@/constants";
import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const SearchBar = () => {
  return (
    <View className="flex flex-row items-center justify-between p-3 bg-white mt-2">
      <TouchableOpacity
        className="flex flex-row p-4 items-center bg-general-500 border  rounded-2xl w-[100%]"
        onPress={() => router.push("/(tabs)/search")}
      >
        <Image
          source={icons.search}
          resizeMode="contain"
          className="size-6"
          tintColor="#000000"
        />
        <Text className="ml-2 text-base text-general-200 font-Latobold">
          Search Store
        </Text>
      </TouchableOpacity>
      {/* <TouchableOpacity className="bg-general-500 p-4 rounded-full ml-3 border">
        <Image source={icons.filter} resizeMode="contain" className="size-5" />
      </TouchableOpacity> */}
    </View>
  );
};

export default SearchBar;
