import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API from '../services/api';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadToken = async () => {
            const storedToken = await AsyncStorage.getItem('token');
            if (storedToken) {
                setToken(storedToken);
                API.defaults.headers.common['x-auth-token'] = storedToken;
                // Here you might want to fetch user data
            }
            setIsLoading(false);
        };
        loadToken();
    }, []);

    const login = async (userData) => {
        try {
            const { data } = await API.post('/auth/login', userData);
            setToken(data.token);
            API.defaults.headers.common['x-auth-token'] = data.token;
            await AsyncStorage.setItem('token', data.token);
            // Fetch user data if needed
        } catch (error) {
            console.error('Login failed', error);
            // Handle error (e.g., show a message to the user)
        }
    };

    const logout = async () => {
        setToken(null);
        delete API.defaults.headers.common['x-auth-token'];
        await AsyncStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ token, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
