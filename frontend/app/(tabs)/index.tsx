import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getMenu } from '../../services/mealApi'; // Assuming mealApi.js is in services

const MealCard = ({ meal }) => (
    <View className="bg-white dark:bg-zinc-900 rounded-xl shadow-md overflow-hidden mb-6">
        <Image source={{ uri: meal.image }} className="w-full h-32" />
        <View className="p-4">
            <View className="flex-row justify-between items-start mb-1">
                <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{meal.name}</Text>
                {/* Status logic can be improved based on real-time data */}
                <Text className="text-xs font-medium px-2 py-1 rounded-full bg-gray-200 text-gray-800">
                    {meal.status || 'Available'}
                </Text>
            </View>
            <Text className="text-sm text-gray-500 dark:text-gray-400 mb-2">{meal.time}</Text>
            {meal.items.map((item, index) => (
                <Text key={index} className="text-base text-gray-600 dark:text-gray-300">- {item.name}</Text>
            ))}
        </View>
    </View>
);

const MenuScreen = () => {
    const [menu, setMenu] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                // Get today's date in YYYY-MM-DD format
                const today = new Date().toISOString().split('T')[0];
                const { data } = await getMenu(today);
                setMenu(data);
            } catch (error) {
                console.error("Failed to fetch menu:", error);
                // Handle error gracefully, maybe show a message
            } finally {
                setLoading(false);
            }
        };
        fetchMenu();
    }, []);

    if (loading) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark">
                <ActivityIndicator size="large" />
            </SafeAreaView>
        );
    }

    if (!menu) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark">
                <Text className="text-lg text-gray-600 dark:text-gray-300">No menu available for today.</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="p-4 border-b border-gray-200 dark:border-gray-800">
                <Text className="text-lg font-bold text-center text-gray-900 dark:text-gray-100">
                    Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}
                </Text>
            </View>
            <ScrollView className="p-4">
                {menu.meals.map((meal) => (
                    <MealCard key={meal._id} meal={meal} />
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

export default MenuScreen;
