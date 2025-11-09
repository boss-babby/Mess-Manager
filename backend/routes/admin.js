const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const Menu = require('../models/Menu');
const Meal = require('../models/Meal');
const User = require('../models/User'); // Import User model

// @route   POST api/admin/costs
// @desc    Update the cost of a meal for a specific day
// @access  Private, Admin
router.post('/costs', [auth, admin], async (req, res) => {
    const { date, mealType, cost } = req.body;
    if (!date || !mealType || cost === undefined) {
        return res.status(400).json({ msg: 'Please provide date, mealType, and cost' });
    }
    try {
        const menu = await Menu.findOne({ date: new Date(date) });
        if (!menu) return res.status(404).json({ msg: 'Menu for this date not found' });
        const meal = menu.meals.find(m => m.name === mealType);
        if (!meal) return res.status(404).json({ msg: `Meal type '${mealType}' not found` });
        meal.cost = cost;
        await menu.save();
        res.json(menu);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   GET api/admin/meal-status/:date
// @desc    Get the meal status for all students on a given day
// @access  Private, Admin
router.get('/meal-status/:date', [auth, admin], async (req, res) => {
    try {
        const date = new Date(req.params.date);

        // 1. Find all students
        const students = await User.find({ role: 'student' }).select('name universityId');

        // 2. For each student, find their meal records for the given date
        const mealStatusPromises = students.map(async (student) => {
            const meals = await Meal.find({ user: student._id, date: date });

            // Create a map for easy lookup
            const mealMap = new Map(meals.map(m => [m.mealType, m.isOn]));

            return {
                user: student,
                // Assume all meals are ON by default unless a record says otherwise
                statuses: {
                    Breakfast: mealMap.has('Breakfast') ? mealMap.get('Breakfast') : true,
                    Lunch: mealMap.has('Lunch') ? mealMap.get('Lunch') : true,
                    Dinner: mealMap.has('Dinner') ? mealMap.get('Dinner') : true,
                }
            };
        });

        const fullMealStatus = await Promise.all(mealStatusPromises);

        res.json(fullMealStatus);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
