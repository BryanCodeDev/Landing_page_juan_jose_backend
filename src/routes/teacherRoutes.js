const express = require('express');
const { body } = require('express-validator');
const { getAllTeachers, getTeacherById, createTeacher, updateTeacher, deleteTeacher } = require('../controllers/teacherController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');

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

module.exports = router;