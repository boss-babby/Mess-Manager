const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    isSpecial: { type: Boolean, default: false },
});

const mealSchema = new mongoose.Schema({
    name: { type: String, required: true, enum: ['Breakfast', 'Lunch', 'Dinner'] },
    time: { type: String, required: true },
    items: [menuItemSchema],
    cost: { type: Number, required: true },
});

const menuSchema = new mongoose.Schema({
    date: { type: Date, required: true, unique: true },
    meals: [mealSchema],
});

module.exports = mongoose.model('Menu', menuSchema);
