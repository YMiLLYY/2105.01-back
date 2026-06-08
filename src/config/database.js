const { Sequelize } = require('sequelize');
require('dotenv').config();

const connectionString =
    process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/calculadora';

const useSsl = process.env.DATABASE_SSL === 'true';

const sequelize = new Sequelize(connectionString, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: useSsl
        ? {
              ssl: {
                  require: true,
                  rejectUnauthorized: false
              }
          }
        : undefined
});

const initDb = async () => {
    await sequelize.authenticate();
    await sequelize.sync();
};

module.exports = {
    sequelize,
    initDb
};