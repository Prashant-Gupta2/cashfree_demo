const axios = require("axios");
const Order = require("../models/orders");

exports.createOrder = async (req, res) => {
  try {
    const { email, amount, method } = req.body;

    const orderId = "order_" + Date.now();

    // 1️⃣ Save order in DB
    await Order.create({
      order_id: orderId,
      amount,
      email,
      status: "PENDING",
      payment_method: method || "unknown"
    });

    // 2️⃣ Call Cashfree API
    const response = await axios.post(
      process.env.BASE_URL,
      {
        order_id: orderId,
        order_amount: amount,
        order_currency: "INR",

        customer_details: {
          customer_id: orderId,
          customer_email: email,
          customer_phone: "9999999999",
        }
      },
      {
        headers: {
          "x-client-id": process.env.APP_ID,
          "x-client-secret": process.env.SECRET_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    // 3️⃣ Return session id
    res.json({
      order_id: orderId,
      payment_session_id: response.data.payment_session_id
    });

  } catch (error) {
    console.log("Create Order Error:", error.response?.data || error.message);
    res.status(500).json({
      message: "Order creation failed"
    });
  }
};


exports.webhook = async (req, res) => {
  try {
    const data = req.body;

    const orderId = data.order?.order_id;
    const status = data.order?.order_status;

    if (!orderId) {
      return res.status(400).send("Invalid webhook data");
    }

    await Order.update(
      { status },
      { where: { order_id: orderId } }
    );

    res.status(200).send("OK");

  } catch (err) {
    console.log("Webhook Error:", err.message);
    res.status(500).send("Webhook error");
  }
};