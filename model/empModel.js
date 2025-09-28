const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Department = require('./departmentModel');

const Employee = sequelize.define('Employee', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING
  },
  age: {
    type: DataTypes.INTEGER
  },
  departmentId: {     
    type: DataTypes.INTEGER,
    references: {
      model: Department,
      key: 'id'
    }
  }
}, {
  tableName: 'employees',
  timestamps: false
});

Department.hasMany(Employee, { foreignKey: 'departmentId' });
Employee.belongsTo(Department, { foreignKey: 'departmentId' });

module.exports = Employee;

