import { ButtonProps } from '@/types/type'
import React from 'react'
import { Text, TouchableOpacity } from 'react-native'

const CustomButton = ({
    title,
    bgVariant="primary",
    textVariant="default",
    className,
    IconLeft,
    IconRight,
    ...props
} : ButtonProps) => {
    const getBgVariantStyle = (variant: ButtonProps['bgVariant']) => {
        switch (variant) {
            case "secondary":
                return "bg-gray-500 border-gray-500"

            case "danger":
                return "bg-red-500 border-red-500"

            case "success":
                return "bg-green-500 border-green-500"

            case "outline":
                return "bg-transparent border-neutral-300 border-[0.5px]"
        
            default:
                return 'bg-primary-500 border-primary-500'
        }
    }

    const getTextVariantStyle = (variant: ButtonProps["textVariant"]) => {
        switch (variant) {
            case "primary":
                return "text-black"

            case "secondary":
                return "text-gray-100"

            case "danger":
                return "text-red-100"

            case "success":
                return "text-green-100"
        
            default:
                return 'text-white'
        }
    }

  return (
    <TouchableOpacity
        className={`w-full p-3 rounded-3xl flex flex-row justify-center items-center border-2
            ${getBgVariantStyle(bgVariant)} ${className}`}
        {...props}
    >
        {IconLeft && <IconLeft />}
        <Text className={`font-LatoHeavy text-lg ${getTextVariantStyle(textVariant)}`}>{title}</Text>
        {IconRight && <IconRight />}
    </TouchableOpacity>
  )
}

export default CustomButton