// models/Order.js
const { DataTypes } = require("sequelize");
const {sequelize} = require("../config/db");

const Order = sequelize.define("Order", {
  order_id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  amount: DataTypes.FLOAT,
  status: {
    type: DataTypes.STRING,
    defaultValue: "PENDING",
  },
  email: DataTypes.STRING,
});

module.exports = Order;