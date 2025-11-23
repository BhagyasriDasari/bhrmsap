const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Organisation = sequelize.define('Organisation', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'organisations', timestamps: true });

module.exports = Organisation;
