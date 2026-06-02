const { validationResult } = require('express-validator');
const Teacher = require('../models/Teacher');
const User = require('../models/User');

const getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.findAll({
            include: [{ model: User, as: 'user', attributes: ['id', 'nombre', 'email', 'foto_perfil'] }],
        });

        res.json(teachers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching teachers', error: error.message });
    }
};

const getTeacherById = async (req, res) => {
    try {
        const teacher = await Teacher.findByPk(req.params.id, {
            include: [{ model: User, as: 'user', attributes: ['id', 'nombre', 'email', 'foto_perfil'] }],
        });

        if (!teacher) {
            return res.status(404).json({ message: 'Teacher not found' });
        }

        res.json(teacher);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching teacher', error: error.message });
    }
};

const createTeacher = async (req, res) => {
    try {
        const { user_id, descripcion, especialidad, disponibilidad } = req.body;

        const user = await User.findByPk(user_id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const existingTeacher = await Teacher.findOne({ where: { user_id } });
        if (existingTeacher) {
            return res.status(400).json({ message: 'User is already a teacher' });
        }

        const teacher = await Teacher.create({
            user_id,
            descripcion,
            especialidad,
            disponibilidad,
        });

        await user.update({ rol: 'profesor' });

        res.status(201).json({
            message: 'Teacher created successfully',
            teacher,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error creating teacher', error: error.message });
    }
};

const updateTeacher = async (req, res) => {
    try {
        const { descripcion, especialidad, disponibilidad } = req.body;

        const teacher = await Teacher.findByPk(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: 'Teacher not found' });
        }

        await teacher.update({ descripcion, especialidad, disponibilidad });

        res.json({
            message: 'Teacher updated successfully',
            teacher,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error updating teacher', error: error.message });
    }
};

const deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByPk(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: 'Teacher not found' });
        }

        await teacher.destroy();

        res.json({ message: 'Teacher deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting teacher', error: error.message });
    }
};

module.exports = {
    getAllTeachers,
    getTeacherById,
    createTeacher,
    updateTeacher,
    deleteTeacher,
};