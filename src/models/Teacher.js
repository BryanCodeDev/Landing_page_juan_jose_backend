const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Teacher = sequelize.define('Teacher', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    descripcion: {
        type: DataTypes.TEXT,
    },
    especialidad: {
        type: DataTypes.STRING(100),
    },
    disponibilidad: {
        type: DataTypes.JSON,
    },
}, {
    tableName: 'teachers',
    timestamps: false,
});

Teacher.belongsTo(User, { as: 'user', foreignKey: 'user_id' });
User.hasOne(Teacher, { as: 'teacher', foreignKey: 'user_id' });

module.exports = Teacher;