import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

const LoginScreen = () => {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark p-4">
      <View className="w-full max-w-md">
        {/* Logo Placeholder */}
        <View className="flex items-center justify-center mb-8">
            <View className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/20">
                <Text className="text-primary text-4xl">🍽️</Text>
            </View>
        </View>

        <Text className="text-[#111813] dark:text-white text-[32px] font-bold text-center pb-2">Welcome Back!</Text>
        <Text className="text-slate-600 dark:text-slate-300 text-base text-center pb-8">Sign in to manage your mess account.</Text>

        {/* Inputs */}
        <View className="flex flex-col gap-4 py-3">
            <TextInput
                className="h-14 bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-[#111813] dark:text-white"
                placeholder="Enter your university ID or email"
                placeholderTextColor="#9CA3AF"
            />
            <TextInput
                className="h-14 bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-[#111813] dark:text-white"
                placeholder="Enter your password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
            />
        </View>

        <View className="flex justify-end pt-2 pb-6">
            <Text className="text-sm font-medium text-primary">Forgot Password?</Text>
        </View>

        {/* Login Button */}
        <TouchableOpacity className="h-14 bg-primary rounded-xl flex items-center justify-center shadow-lg">
            <Text className="text-black text-base font-bold">Login</Text>
        </TouchableOpacity>

         {/* Separator */}
        <View className="flex-row items-center py-4">
            <View className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <Text className="mx-4 text-sm text-gray-500 dark:text-gray-400">OR</Text>
            <View className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
        </View>

        {/* SSO Button */}
        <TouchableOpacity className="h-14 bg-white dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl flex-row items-center justify-center">
            <Text className="text-[#111813] dark:text-white text-base font-medium">Login with University SSO</Text>
        </TouchableOpacity>

        <View className="flex-row justify-center pt-8">
            <Text className="text-sm text-gray-500 dark:text-gray-400">Don&apos;t have an account? </Text>
            <TouchableOpacity onPress={() => router.replace('/signup')}>
                 <Text className="font-medium text-primary">Sign up</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;
