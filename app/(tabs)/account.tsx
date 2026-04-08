import {  Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const account = () => {
  return (
   <SafeAreaView className="flex-1 bg-[#F8F9FA]">
    <View className="flex-1 justify-center items-center">
      <Text className="text-2xl font-LatoBold text-[#6d7178]">Account Screen</Text>
    </View>
  </SafeAreaView>
  )
}

export default account

