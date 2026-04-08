import { icons } from '@/constants'
import React from 'react'
import { Image, Text, View } from 'react-native'
import CustomButton from './CustomButton'

const OAuth = ({title}:{title: string}) => {
  return (
    <View>
        <View className='flex flex-row justify-center items-center mt-4 gap-x-3'>
            <View className='flex-1 h-[1px] bg-general-100' />
            <Text className='text-lg'>Or</Text>
            <View className='flex-1 h-[1px] bg-general-100' />
        </View>
        <CustomButton 
            title={title}
            className='mt-5 w-full'
            bgVariant='outline'
            textVariant='primary'
            IconLeft={() => (
                <Image source={icons.google} resizeMode='contain' className='w-5 h-5 mx-2' />
            )}
        />
    </View>
  )
}

export default OAuth