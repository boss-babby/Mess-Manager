import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API, { getCurrentUser } from '../services/api';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const loadUserData = async (token) => {
        try {
            API.defaults.headers.common['x-auth-token'] = token;
            const { data } = await getCurrentUser();
            setUser(data);
        } catch (error) {
            console.error("Failed to load user data", error);
            // This might happen if the token is expired, so we log out
            logout();
        }
    };

    useEffect(() => {
        const loadState = async () => {
            const storedToken = await AsyncStorage.getItem('token');
            if (storedToken) {
                setToken(storedToken);
                await loadUserData(storedToken);
            }
            setIsLoading(false);
        };
        loadState();
    }, []);

    const login = async (userData) => {
        try {
            const { data } = await API.post('/auth/login', userData);
            setToken(data.token);
            await AsyncStorage.setItem('token', data.token);
            await loadUserData(data.token);
        } catch (error) {
            console.error('Login failed', error);
            throw error; // Re-throw to be handled by the component
        }
    };

    const logout = async () => {
        setUser(null);
        setToken(null);
        delete API.defaults.headers.common['x-auth-token'];
        await AsyncStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
