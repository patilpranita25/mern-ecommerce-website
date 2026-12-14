import Payment from "../models/Payment.js";
import Order from "../models/Order.js";

export const createPayment = async (req, res) => {
  try {
    const {
      orderId,
      paymentMethod,
    } = req.body;

    if (!orderId) {
      return res.status(400).json({
        message: "Order ID is required",
      });
    }

    if (!paymentMethod) {
      return res.status(400).json({
        message: "Payment method is required",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    // Generate demo transaction ID
    const transactionId =
      "TXN" + Date.now();

    // For this demo, payment is successful
    const payment = await Payment.create({
      orderId,
      paymentMethod,
      paymentStatus:
        paymentMethod === "COD"
          ? "Pending"
          : "Paid",
      transactionId,
    });

    // Update order payment information
    order.paymentMethod = paymentMethod;

    order.paymentStatus =
      paymentMethod === "COD"
        ? "Pending"
        : "Paid";

    await order.save();

    res.status(201).json({
      message:
        paymentMethod === "COD"
          ? "Order placed with Cash on Delivery"
          : "Payment successful",

      paymentId: payment._id,

      transactionId,
    });
  } catch (error) {
    console.error(
      "PAYMENT ERROR:",
      error
    );

    res.status(500).json({
      message: "Payment failed",
      error: error.message,
    });
  }
};