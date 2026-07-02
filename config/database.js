const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "expense_app",
  "root",
  "Indian@2040",
  {
    host: "localhost",
    dialect: "mysql"
  }
);

module.exports = sequelize;