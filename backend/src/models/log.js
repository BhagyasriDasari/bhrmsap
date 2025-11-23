const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Log = sequelize.define('Log', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  organisation_id: DataTypes.INTEGER,
  user_id: DataTypes.INTEGER,
  action: DataTypes.STRING,
  meta: DataTypes.JSON
}, { tableName: 'logs', timestamps: true });

module.exports = Log;
