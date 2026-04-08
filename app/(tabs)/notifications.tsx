import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const notifications = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#F8F9FA]">
    <View className="flex-1 justify-center items-center">
      <Text className="text-2xl font-LatoBold text-[#6d7178]">Notifications Screen</Text>
    </View>
  </SafeAreaView>
  )
}

export default notifications