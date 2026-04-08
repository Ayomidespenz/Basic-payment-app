import CustomButton from "@/components/CustomButton";
import { onboarding } from "@/constants";
import React, { useRef, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";

const Onboarding = () => {
  const swiperRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isLastSlide = activeIndex === onboarding.length - 1;

  return (
    <SafeAreaView
      className="bg-[#608843] flex-1"
      edges={["top", "left", "right"]}
    >
      <View className="flex-1 bg-white">
        <TouchableOpacity
          onPress={() => {}}
          className="w-full justify-end items-end p-5"
        >
          <Text className="text-black text-md font-LatoBold">Skip</Text>
        </TouchableOpacity>

        <Swiper
          ref={swiperRef}
          loop={false}
          dot={
            <View className="w-[32px] h-[4px] mx-1 bg-[#E2E8F0] rounded-full" />
          }
          activeDot={
            <View className="w-[32px] h-[4px] mx-1 bg-[#608843] rounded-full" />
          }
          onIndexChanged={(index) => setActiveIndex(index)}
          className="flex-1"
        >
          {onboarding.map((item) => (
            <View
              key={item.id}
              className="flex items-center justify-center p-5"
            >
              <Image source={item.image} className="w-full h-[350px]" />
              <View className="flex flex-row justify-center items-center mt-7">
                <Text className="text-black font-bold text-3xl mx-11 text-center">
                  {item.title}
                </Text>
              </View>
              <Text className="text-lg font-LatoSemibold text-center text-[#858585] mx-10 mt-3">
                {item.description}
              </Text>
            </View>
          ))}
        </Swiper>

        <View className="flex items-center justify-center px-5 mb-4">
          <CustomButton
            title={isLastSlide ? "Get Started" : "Next"}
            className="w-11/12 mt-10 py-4"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Onboarding;
