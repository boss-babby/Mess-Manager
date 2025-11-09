import '../global.css';
import React, { useContext, useEffect } from 'react';
import { useRouter, useSegments, Stack } from 'expo-router';
import { AuthProvider, AuthContext } from '../context/AuthContext';

const InitialLayout = () => {
    const { token, isLoading } = useContext(AuthContext);
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === '(auth)';

        if (token && inAuthGroup) {
            router.replace('/(tabs)');
        } else if (!token && !inAuthGroup) {
            router.replace('/login');
        }
    }, [token, isLoading, segments, router]);

    return (
        <Stack>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        </Stack>
    )
};

export default function RootLayout() {
  return (
    <AuthProvider>
        <InitialLayout />
    </AuthProvider>
  );
}
