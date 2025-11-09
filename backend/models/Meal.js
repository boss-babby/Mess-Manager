const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    mealType: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner'], required: true },
    isOn: { type: Boolean, default: true },
});

// To prevent duplicate entries for the same user, date, and meal type
mealSchema.index({ user: 1, date: 1, mealType: 1 }, { unique: true });

module.exports = mongoose.model('Meal', mealSchema);
