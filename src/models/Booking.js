const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Teacher = require('./Teacher');

const Booking = sequelize.define('Booking', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    teacher_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Teacher,
            key: 'id',
        },
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    hora: {
        type: DataTypes.TIME,
        allowNull: false,
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'confirmada', 'finalizada', 'cancelada'),
        defaultValue: 'pendiente',
    },
}, {
    tableName: 'bookings',
    timestamps: true,
    underscored: true,
});

Booking.belongsTo(User, { as: 'student', foreignKey: 'student_id' });
Booking.belongsTo(Teacher, { as: 'teacher', foreignKey: 'teacher_id' });
User.hasMany(Booking, { as: 'bookings', foreignKey: 'student_id' });
Teacher.hasMany(Booking, { as: 'bookings', foreignKey: 'teacher_id' });

module.exports = Booking;