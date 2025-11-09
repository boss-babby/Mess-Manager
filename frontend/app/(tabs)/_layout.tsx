import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Menu',
        }}
      />
      <Tabs.Screen
        name="manageMeals"
        options={{
          title: 'Manage Meals',
        }}
      />
    </Tabs>
  );
}
