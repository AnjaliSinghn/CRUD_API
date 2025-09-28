const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Department = sequelize.define('Department', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  deptName: {
    type: DataTypes.STRING,
  }
}, {
  tableName: 'departments',
  timestamps: false
});

module.exports = Department;
