import API from './api';

export const getMenu = (date) => API.get(`/menu/${date}`);

export const toggleMeal = (mealData) => API.post('/meals/toggle', mealData);

export const getUserMeals = (date) => API.get(`/meals/${date}`);
