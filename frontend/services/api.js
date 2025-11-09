import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5001/api', // This should be in an env file
    headers: {
        'Content-Type': 'application/json',
    },
});

export const login = (userData) => API.post('/auth/login', userData);
export const register = (userData) => API.post('/auth/register', userData);
export const getCurrentUser = () => API.get('/auth');

export default API;
