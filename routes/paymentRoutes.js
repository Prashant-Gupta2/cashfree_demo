// routes/paymentRoutes.js
const express = require("express");
const router = express.Router();
const controller = require("../controller/paymentController");

router.post("/create-order", controller.createOrder);
router.post("/webhook", controller.webhook);

module.exports = router;