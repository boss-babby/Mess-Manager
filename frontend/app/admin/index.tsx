import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { updateMealCost } from '../../services/adminApi';

const MealCostInput = ({ mealName, icon, cost, setCost }) => {
    return (
        <View className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
            <View className="flex-row items-center mb-3">
                <View className="w-12 h-12 bg-primary/20 rounded-full justify-center items-center mr-4">
                    <Text>{icon}</Text>
                </View>
                <Text className="text-lg font-bold flex-1 text-gray-900 dark:text-gray-100">{mealName}</Text>
            </View>
            <Text className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Enter total cost</Text>
            <View className="relative">
                <Text className="absolute left-4 top-3.5 text-gray-500">₹</Text>
                <TextInput
                    className="h-14 bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg pl-8 pr-4 text-base"
                    placeholder="0"
                    keyboardType="numeric"
                    value={cost}
                    onChangeText={setCost}
                />
            </View>
        </View>
    );
};

const UpdateDailyCostsScreen = () => {
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [breakfastCost, setBreakfastCost] = useState('');
    const [lunchCost, setLunchCost] = useState('');
    const [dinnerCost, setDinnerCost] = useState('');

    const handleDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowDatePicker(Platform.OS === 'ios');
        setDate(currentDate);
    };

    const handleSaveChanges = async () => {
        try {
            const dateString = date.toISOString().split('T')[0];
            const costs = [
                { mealType: 'Breakfast', cost: parseFloat(breakfastCost) },
                { mealType: 'Lunch', cost: parseFloat(lunchCost) },
                { mealType: 'Dinner', cost: parseFloat(dinnerCost) },
            ];
            const promises = costs
                .filter(item => !isNaN(item.cost))
                .map(item => updateMealCost({ date: dateString, ...item }));

            await Promise.all(promises);
            Alert.alert('Success', 'Meal costs have been updated.');
        } catch (error) {
            console.error("Failed to update costs:", error);
            Alert.alert('Error', 'Could not update costs. Please try again.');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="p-4 border-b border-gray-200 dark:border-gray-700">
                <Text className="text-lg font-bold text-center text-gray-900 dark:text-gray-100">Update Daily Costs</Text>
            </View>
            <ScrollView className="p-4 space-y-4">
                <TouchableOpacity onPress={() => setShowDatePicker(true)} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                    <Text className="text-base font-medium text-center">
                        Date: {date.toLocaleDateString()}
                    </Text>
                </TouchableOpacity>

                {showDatePicker && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={handleDateChange}
                    />
                )}

                <MealCostInput mealName="Breakfast" icon="☀️" cost={breakfastCost} setCost={setBreakfastCost} />
                <MealCostInput mealName="Lunch" icon="🍱" cost={lunchCost} setCost={setLunchCost} />
                <MealCostInput mealName="Dinner" icon="🌙" cost={dinnerCost} setCost={setDinnerCost} />

            </ScrollView>
            <View className="p-4">
                 <TouchableOpacity onPress={handleSaveChanges} className="bg-primary h-14 rounded-xl flex items-center justify-center">
                    <Text className="text-black font-bold text-base">Save Changes</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default UpdateDailyCostsScreen;
