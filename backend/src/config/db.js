const { Sequelize } = require('sequelize');
require('dotenv').config();

const dialect = process.env.DB_DIALECT || 'sqlite';

let sequelize;
if (dialect === 'sqlite') {
  const storage = process.env.DB_STORAGE || './data/hrms.sqlite';
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage,
    logging: false
  });
} else {
  // example for other DBs (not used for sqlite)
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      dialect,
      logging: false
    }
  );
}

module.exports = sequelize;
