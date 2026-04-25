const axios = require("axios");
const Order = require("../models/orders");

exports.createOrder = async (req, res) => {
  
  try {
    const { email, amount } = req.body;

    const orderId = "order_" + Date.now();

    await Order.create({
      order_id: orderId,
      amount,
      email,
    });

   const response = await axios.post(
  process.env.BASE_URL,
  {
    order_id: orderId,
    order_amount: Number(amount), 
    order_currency: "INR",
    customer_details: {
      customer_id: orderId,
      customer_email: email,
      customer_phone: "9999999999",
    },
  },
  {
    headers: {
  "x-client-id": process.env.APP_ID,
  "x-client-secret": process.env.SECRET_KEY,
  "x-api-version": "2022-09-01", 
  "Content-Type": "application/json"
}
  }
);
 console.log("Cashfree Response:", response.data);

    if (!response.data.payment_session_id) {
      return res.status(400).json({
        message: "Session ID not received from Cashfree",
        error: response.data,
      });
    }

    res.json({
      order_id: orderId,
      payment_session_id: response.data.payment_session_id,
    });
  }
 catch (error) {
  return res.status(500).json({
    message: "Order creation failed",
    error: error.response?.data || error.message
  });
}
};


exports.webhook = async (req, res) => {
  const orderId = req.body.order.order_id;
  const status = req.body.order.order_status;

  await Order.update({ status }, { where: { order_id: orderId } });

  res.send("OK");
};