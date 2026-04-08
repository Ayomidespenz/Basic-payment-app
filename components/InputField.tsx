import { InputFieldProps } from '@/types/type';
import React, { useState } from 'react';
import { Image, Keyboard, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

const InputField = ({
    labelStyle, 
    label, 
    icon, 
    iconRight,
    secureTextEntry=false,
    containerStyle,
    inputStyle,
    iconStyle,
    className,
    editable = true,
    ...props
} : InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView className='flex-1' 
        behavior={Platform.OS === 'ios' ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className='my-2 w-full'>
            <Text className={`text-lg font-LatoSemibold mb-3 ${labelStyle}`}>
                {label}
            </Text>
            <View className={`flex flex-row justify-start rounded-3xl items-center relative ${isFocused ? 'border-primary-500 border-2' : 'border-gray-200 border-2'} ${!editable ? 'bg-gray-100' : ''} ${containerStyle}`}>
                {icon && <Image source={icon} className={`w-6 h-6 ml-4 ${iconStyle}`} />}
                <TextInput 
                    className={`rounded-3xl p-4 flex-1 text-left font-LatoSemibold text-[15px] ${inputStyle}`}
                    secureTextEntry={secureTextEntry && !showPassword}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    editable={editable}
                    placeholderTextColor="#999"
                    {...props}
                />
                {iconRight && secureTextEntry && (
                  <TouchableOpacity 
                    onPress={() => setShowPassword(!showPassword)}
                    className="mr-4"
                    disabled={!editable}
                  >
                    <Image 
                      source={iconRight} 
                      className={`w-6 h-6 ${iconStyle}`}
                      tintColor={showPassword ? "#A853B1" : "#999"}
                    />
                  </TouchableOpacity>
                )}
                {iconRight && !secureTextEntry && <Image source={iconRight} className={`w-6 h-6 mr-4 ${iconStyle}`} />}
            </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}

export default InputField