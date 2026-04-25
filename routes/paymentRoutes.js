const express = require("express");
const router = express.Router();

const paymentController = require("../controller/paymentController");

router.post("/create-order", paymentController.createOrder);
router.post("/webhook", paymentController.webhook);

module.exports = router;