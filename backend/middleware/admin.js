const User = require('../models/User');

module.exports = async function (req, res, next) {
    try {
        // We assume the general 'auth' middleware has already run
        // and attached the user's ID to the request object.
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ msg: 'Access denied. Not an admin.' });
        }

        // If the user is an admin, proceed to the next middleware/route handler
        next();
    } catch (err) {
        console.error('Something went wrong with admin middleware');
        res.status(500).send('Server Error');
    }
};
