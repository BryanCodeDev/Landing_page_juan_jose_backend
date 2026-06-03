const express = require('express');
const { body } = require('express-validator');
const { getAllTeachers, getTeacherById, createTeacher, updateTeacher, deleteTeacher } = require('../controllers/teacherController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');
const Teacher = require('../models/Teacher');

const router = express.Router();

router.get('/', getAllTeachers);
router.get('/:id', getTeacherById);
router.post('/', authMiddleware, roleMiddleware('admin'), [
    body('user_id').notEmpty().isInt(),
    body('descripcion').optional(),
    body('especialidad').optional(),
], createTeacher);
router.put('/:id', authMiddleware, roleMiddleware('admin', 'profesor'), updateTeacher);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), deleteTeacher);

router.get('/me/availability', authMiddleware, roleMiddleware('profesor'), async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ where: { user_id: req.userId } });
        if (!teacher) {
            return res.json({ slots: {} });
        }
        res.json({ slots: teacher.disponibilidad || {} });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching availability', error: error.message });
    }
});

router.post('/me/availability', authMiddleware, roleMiddleware('profesor'), async (req, res) => {
    try {
        const { slots } = req.body;
        const teacher = await Teacher.findOne({ where: { user_id: req.userId } });
        if (!teacher) {
            return res.status(404).json({ message: 'Teacher profile not found' });
        }
        await teacher.update({ disponibilidad: slots });
        res.json({ message: 'Availability updated', slots });
    } catch (error) {
        res.status(500).json({ message: 'Error updating availability', error: error.message });
    }
});

module.exports = router;