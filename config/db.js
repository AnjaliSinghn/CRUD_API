
const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('empdb', 'root', 'Anjali@#123', {
  host: 'localhost',
  dialect: 'mysql'
});
module.exports = sequelize;


