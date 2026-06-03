const { validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Teacher = require('../models/Teacher');
const User = require('../models/User');

const getAllBookings = async (req, res) => {
    try {
        let where = {};

        if (req.user.rol === 'usuario') {
            where.student_id = req.userId;
        } else if (req.user.rol === 'profesor') {
            const teacher = await Teacher.findOne({ where: { user_id: req.userId } });
            if (teacher) {
                where.teacher_id = teacher.id;
            } else {
                return res.json([]);
            }
        }

        const bookings = await Booking.findAll({
            where,
            include: [
                { model: User, as: 'student', attributes: ['id', 'nombre', 'email'] },
                { model: Teacher, as: 'teacher', include: [{ model: User, as: 'user', attributes: ['nombre', 'email'] }] },
            ],
        });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error: error.message });
    }
};

const createBooking = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { teacher_id, fecha, hora } = req.body;

        const teacher = await Teacher.findByPk(teacher_id);
        if (!teacher) {
            return res.status(404).json({ message: 'Teacher not found' });
        }

        const existingBooking = await Booking.findOne({
            where: {
                teacher_id,
                fecha,
                hora,
                estado: { $in: ['pendiente', 'confirmada'] }
            },
        });

        if (existingBooking) {
            return res.status(400).json({ message: 'Time slot already booked' });
        }

        const booking = await Booking.create({
            student_id: req.userId,
            teacher_id,
            fecha,
            hora,
        });

        res.status(201).json({
            message: 'Booking created successfully',
            booking,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error creating booking', error: error.message });
    }
};

const updateBooking = async (req, res) => {
    try {
        const { estado, fecha, hora } = req.body;
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (req.user.rol === 'admin') {
            await booking.update({ estado, fecha, hora });
            return res.json({
                message: 'Booking updated successfully',
                booking,
            });
        }

        const teacher = await Teacher.findOne({
            where: { user_id: req.userId, id: booking.teacher_id },
        });
        if (!teacher) {
            return res.status(403).json({ message: 'Not authorized to update this booking' });
        }

        await booking.update({ estado, fecha, hora });

        res.json({
            message: 'Booking updated successfully',
            booking,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error updating booking', error: error.message });
    }
};

const deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (req.user.rol === 'admin') {
            await booking.update({ estado: 'cancelada' });
            return res.json({ message: 'Booking cancelled successfully' });
        }

        if (booking.student_id !== req.userId) {
            return res.status(403).json({ message: 'Not authorized to cancel this booking' });
        }

        await booking.update({ estado: 'cancelada' });

        res.json({ message: 'Booking cancelled successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error cancelling booking', error: error.message });
    }
};

module.exports = {
    getAllBookings,
    createBooking,
    updateBooking,
    deleteBooking,
};