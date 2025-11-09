import API from './api';

// date format: YYYY-MM-DD
// mealType: 'Breakfast', 'Lunch', or 'Dinner'
// cost: number
export const updateMealCost = (costData) => API.post('/admin/costs', costData);

// date format: YYYY-MM-DD
export const getMealStatus = (date) => API.get(`/admin/meal-status/${date}`);
