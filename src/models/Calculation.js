const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Calculation = sequelize.define(
    'Calculation',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        num1: {
            type: DataTypes.DOUBLE,
            allowNull: false
        },
        num2: {
            type: DataTypes.DOUBLE,
            allowNull: false
        },
        operation: {
            type: DataTypes.STRING(8),
            allowNull: false
        },
        result: {
            type: DataTypes.DOUBLE,
            allowNull: false
        }
    },
    {
        tableName: 'calculations',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false
    }
);

module.exports = Calculation;
