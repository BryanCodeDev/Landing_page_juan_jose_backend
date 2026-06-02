const express = require('express');
const { body } = require('express-validator');
const { getAllBookings, createBooking, updateBooking, deleteBooking } = require('../controllers/bookingController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');

const router = express.Router();

router.get('/', authMiddleware, getAllBookings);
router.post('/', authMiddleware, [
    body('teacher_id').notEmpty().isInt(),
    body('fecha').notEmpty().isISO8601(),
    body('hora').notEmpty().matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
], createBooking);
router.put('/:id', authMiddleware, updateBooking);
router.delete('/:id', authMiddleware, deleteBooking);

module.exports = router;