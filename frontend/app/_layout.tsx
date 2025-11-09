import '../global.css';
import React, { useContext, useEffect } from 'react';
import { useRouter, useSegments, Stack } from 'expo-router';
import { AuthProvider, AuthContext } from '../context/AuthContext';
import { ActivityIndicator, View } from 'react-native';

const InitialLayout = () => {
    const { user, token, isLoading } = useContext(AuthContext);
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === '(auth)';
        const inAppGroup = segments[0] === '(tabs)' || segments[0] === 'admin';

        if (token && !inAppGroup) {
            // User is authenticated but not in a main app screen yet
            if (user?.role === 'admin') {
                router.replace('/admin');
            } else {
                router.replace('/(tabs)');
            }
        } else if (!token && !inAuthGroup) {
            // User is not authenticated and not in the auth flow
            router.replace('/login');
        }
    }, [token, isLoading, user, segments, router]);

    if (isLoading) {
        return <View className="flex-1 justify-center items-center"><ActivityIndicator size="large" /></View>;
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="admin" />
            <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        </Stack>
    );
};

export default function RootLayout() {
  return (
    <AuthProvider>
        <InitialLayout />
    </AuthProvider>
  );
}
