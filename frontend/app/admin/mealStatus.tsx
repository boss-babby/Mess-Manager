import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TextInput, ScrollView, Image, ActivityIndicator, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { getMealStatus } from '../../services/adminApi';

const StudentStatusCard = ({ studentStatus }) => {
    // Determine the overall status for display. This is a simplification.
    // A more complex logic might be needed based on which meal is most relevant.
    const isOffAnyMeal = Object.values(studentStatus.statuses).some(status => !status);
    const overallStatus = isOffAnyMeal ? 'OFF' : 'ON';

    return (
        <View className="flex-row items-center bg-white dark:bg-card-dark p-3 rounded-lg shadow-sm mb-2">
            <Image source={{ uri: `https://i.pravatar.cc/150?u=${studentStatus.user._id}` }} className="w-12 h-12 rounded-full mr-4" />
            <View className="flex-1">
                <Text className="text-base font-medium text-text-light-primary dark:text-text-dark-primary">{studentStatus.user.name}</Text>
                <Text className="text-sm text-text-light-secondary dark:text-text-dark-secondary">ID: {studentStatus.user.universityId}</Text>
                <View className="flex-row space-x-2 mt-1">
                   <Text className={`text-xs font-bold ${studentStatus.statuses.Breakfast ? 'text-green-500' : 'text-red-500'}`}>B</Text>
                   <Text className={`text-xs font-bold ${studentStatus.statuses.Lunch ? 'text-green-500' : 'text-red-500'}`}>L</Text>
                   <Text className={`text-xs font-bold ${studentStatus.statuses.Dinner ? 'text-green-500' : 'text-red-500'}`}>D</Text>
                </View>
            </View>
            <View className={`px-3 py-1 rounded-full ${overallStatus === 'ON' ? 'bg-green-100' : 'bg-red-100'}`}>
                <Text className={`font-semibold ${overallStatus === 'ON' ? 'text-green-800' : 'text-red-800'}`}>{overallStatus}</Text>
            </View>
        </View>
    );
};

const DailyMealStatusScreen = () => {
    const [allStudentStatus, setAllStudentStatus] = useState([]);
    const [loading, setLoading] = useState(true);
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [filter, setFilter] = useState('All'); // 'All', 'ON', 'OFF'

    useEffect(() => {
        const fetchStatus = async () => {
            setLoading(true);
            try {
                const dateString = date.toISOString().split('T')[0];
                const { data } = await getMealStatus(dateString);
                setAllStudentStatus(data);
            } catch (error) {
                console.error("Failed to fetch meal status:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStatus();
    }, [date]);

    const handleDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowDatePicker(Platform.OS === 'ios');
        setDate(currentDate);
    };

    const filteredData = useMemo(() => {
        if (filter === 'All') return allStudentStatus;
        return allStudentStatus.filter(student => {
            const isOffAnyMeal = Object.values(student.statuses).some(status => !status);
            return filter === 'ON' ? !isOffAnyMeal : isOffAnyMeal;
        });
    }, [allStudentStatus, filter]);

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="p-4 border-b border-border-light dark:border-border-dark">
                <Text className="text-lg font-bold text-center text-text-light-primary dark:text-text-dark-primary">Daily Meal Status</Text>
                <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                    <Text className="text-base font-bold text-center text-primary mt-1">{date.toLocaleDateString()}</Text>
                </TouchableOpacity>
            </View>

            {showDatePicker && <DateTimePicker value={date} mode="date" display="default" onChange={handleDateChange} />}

            <View className="p-4">
                <TextInput className="h-12 bg-white dark:bg-card-dark rounded-lg px-4 text-base" placeholder="Search by name or ID" />
            </View>

            <View className="flex-row justify-around mb-4">
                <TouchableOpacity onPress={() => setFilter('All')} className={`px-4 py-2 rounded-full ${filter === 'All' ? 'bg-primary' : 'bg-gray-200'}`}><Text>All</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => setFilter('ON')} className={`px-4 py-2 rounded-full ${filter === 'ON' ? 'bg-primary' : 'bg-gray-200'}`}><Text>Meals ON</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => setFilter('OFF')} className={`px-4 py-2 rounded-full ${filter === 'OFF' ? 'bg-primary' : 'bg-gray-200'}`}><Text>Meals OFF</Text></TouchableOpacity>
            </View>

            {loading ? <ActivityIndicator size="large" /> : (
                <ScrollView className="px-4">
                    {filteredData.length > 0 ? (
                        filteredData.map(status => <StudentStatusCard key={status.user._id} studentStatus={status} />)
                    ) : (
                        <Text className="text-center text-gray-500 mt-8">No student data available.</Text>
                    )}
                </ScrollView>
            )}
        </SafeAreaView>
    );
};

export default DailyMealStatusScreen;
