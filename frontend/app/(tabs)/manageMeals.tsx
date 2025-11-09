import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Switch, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getUserMeals, toggleMeal } from '../../services/mealApi';
import { AuthContext } from '../../context/AuthContext';

const ManageMealsScreen = () => {
    const { token } = useContext(AuthContext);
    const [meals, setMeals] = useState({ Breakfast: true, Lunch: true, Dinner: true });
    const [loading, setLoading] = useState(true);

    const getTomorrowDate = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split('T')[0];
    };

    useEffect(() => {
        const fetchUserMeals = async () => {
            if (!token) return;
            try {
                const tomorrow = getTomorrowDate();
                const { data } = await getUserMeals(tomorrow);
                // Initialize meals state based on fetched data
                const initialMeals = { Breakfast: true, Lunch: true, Dinner: true };
                data.forEach(meal => {
                    initialMeals[meal.mealType] = meal.isOn;
                });
                setMeals(initialMeals);
            } catch (error) {
                console.error("Failed to fetch user meals:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUserMeals();
    }, [token]);

    const handleToggle = (mealType) => {
        setMeals(prev => ({ ...prev, [mealType]: !prev[mealType] }));
    };

    const handleSaveChanges = async () => {
        try {
            const tomorrow = getTomorrowDate();
            // Create an array of promises for each meal toggle
            const promises = Object.entries(meals).map(([mealType, isOn]) =>
                toggleMeal({ date: tomorrow, mealType, isOn })
            );
            await Promise.all(promises);
            Alert.alert("Success", "Your meal preferences have been updated.");
        } catch (error) {
            console.error("Failed to save changes:", error);
            Alert.alert("Error", "Could not update your preferences. Please try again.");
        }
    };

    if (loading) {
        return <ActivityIndicator size="large" className="flex-1" />;
    }

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="p-4 border-b border-gray-200 dark:border-gray-800">
                <Text className="text-lg font-bold text-center text-gray-900 dark:text-gray-100">Manage Tomorrow&apos;s Meals</Text>
            </View>

            <View className="p-4">
                <Text className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Tomorrow, {new Date(getTomorrowDate()).toLocaleDateString()}</Text>
                 <View className="bg-primary/20 p-3 rounded-lg flex-row items-center mb-6">
                    <Text className="text-sm text-gray-800 dark:text-gray-200">You can make changes until 10:00 PM tonight.</Text>
                </View>
                {Object.keys(meals).map((mealType) => (
                    <View key={mealType} className="flex-row justify-between items-center bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-sm mb-4">
                        <Text className="text-base font-medium text-gray-900 dark:text-gray-100">{mealType}</Text>
                        <Switch
                            trackColor={{ false: '#767577', true: '#13ec5b' }}
                            thumbColor={meals[mealType] ? '#f4f3f4' : '#f4f3f4'}
                            onValueChange={() => handleToggle(mealType)}
                            value={meals[mealType]}
                        />
                    </View>
                ))}
                <TouchableOpacity onPress={handleSaveChanges} className="bg-primary mt-8 py-4 rounded-full flex items-center justify-center shadow-lg">
                    <Text className="text-black font-bold text-base">Save Changes</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default ManageMealsScreen;
