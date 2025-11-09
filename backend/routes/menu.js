const express = require('express');
const router = express.Router();
const Menu = require('../models/Menu');

// Get menu for a specific day
router.get('/:date', async (req, res) => {
    try {
        const menu = await Menu.findOne({ date: req.params.date });
        if (!menu) {
            return res.status(404).json({ msg: 'Menu not found for this date' });
        }
        res.json(menu);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
