import { Tabs } from 'expo-router';
import React from 'react';

export default function AdminTabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Update Costs',
        }}
      />
      <Tabs.Screen
        name="mealStatus"
        options={{
          title: 'Meal Status',
        }}
      />
    </Tabs>
  );
}
