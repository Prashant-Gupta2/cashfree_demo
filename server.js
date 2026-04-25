const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB, sequelize } = require("./config/db");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", paymentRoutes);

const startServer = async () => {
  await connectDB(); 

  await sequelize.sync();

  app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
  });
};

startServer();