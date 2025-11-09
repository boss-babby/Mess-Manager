import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

const SignupScreen = () => {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark p-4">
      <View className="w-full max-w-md">
        <View className="flex items-center justify-center mb-8">
            <View className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/20">
                <Text className="text-primary text-4xl">🍽️</Text>
            </View>
        </View>

        <Text className="text-[#111813] dark:text-white text-[32px] font-bold text-center pb-2">Create Account</Text>
        <Text className="text-slate-600 dark:text-slate-300 text-base text-center pb-8">Join us to manage your mess meals.</Text>

        <View className="flex flex-col gap-4 py-3">
            <TextInput
                className="h-14 bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-[#111813] dark:text-white"
                placeholder="Full Name"
                placeholderTextColor="#9CA3AF"
            />
            <TextInput
                className="h-14 bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-[#111813] dark:text-white"
                placeholder="University ID"
                placeholderTextColor="#9CA3AF"
            />
            <TextInput
                className="h-14 bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-[#111813] dark:text-white"
                placeholder="Email Address"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
            />
            <TextInput
                className="h-14 bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-[#111813] dark:text-white"
                placeholder="Password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
            />
        </View>

        <TouchableOpacity className="h-14 bg-primary rounded-xl flex items-center justify-center shadow-lg mt-6">
            <Text className="text-black text-base font-bold">Sign Up</Text>
        </TouchableOpacity>

        <View className="flex-row justify-center pt-8">
            <Text className="text-sm text-gray-500 dark:text-gray-400">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.replace('/login')}>
                 <Text className="font-medium text-primary">Log in</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SignupScreen;
