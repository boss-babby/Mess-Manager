const express = require('express');
const router = express.Router();
const Meal = require('../models/Meal');
const auth = require('../middleware/auth'); // We will create this middleware next

// Get user's meal status for a specific day
router.get('/:date', auth, async (req, res) => {
    try {
        const meals = await Meal.find({ user: req.user.id, date: req.params.date });
        res.json(meals);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Toggle a meal for the next day
router.post('/toggle', auth, async (req, res) => {
    const { date, mealType, isOn } = req.body;
    try {
        let meal = await Meal.findOne({ user: req.user.id, date, mealType });
        if (meal) {
            meal.isOn = isOn;
            await meal.save();
        } else {
            meal = new Meal({ user: req.user.id, date, mealType, isOn });
            await meal.save();
        }
        res.json(meal);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
