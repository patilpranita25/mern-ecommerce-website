import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/product.js";


// ===============================
// PLACE ORDER
// ===============================

export const placeOrder = async (req, res) => {
  try {
    const { userId, address } = req.body;

    // Check required data
    if (!userId) {
      return res.status(400).json({
        message: "User ID is required",
      });
    }

    if (!address) {
      return res.status(400).json({
        message: "Address is required",
      });
    }

    // Get cart
    const cart = await Cart.findOne({ userId })
      .populate("items.productId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        message: "Cart is empty",
      });
    }

    // Remove invalid/deleted products
    const validItems = cart.items.filter(
      (item) => item.productId !== null
    );

    if (validItems.length === 0) {
      return res.status(400).json({
        message: "No valid products in cart",
      });
    }

    // Prepare order items
    const orderItems = validItems.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price,
    }));

    // Calculate total
    const totalAmount = orderItems.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );

    // Check stock before deducting
    for (const item of validItems) {
      if (item.productId.stock < item.quantity) {
        return res.status(400).json({
          message: `Not enough stock for ${item.productId.title}`,
        });
      }
    }

    // Deduct stock
    for (const item of validItems) {
      await Product.findByIdAndUpdate(
        item.productId._id,
        {
          $inc: {
            stock: -item.quantity,
          },
        }
      );
    }

    // Create order
    const order = await Order.create({
      userId,
      items: orderItems,
      address,
      totalAmount,
      paymentMethod: "COD",
    });

    // Clear cart
    await Cart.findOneAndUpdate(
      { userId },
      {
        $set: {
          items: [],
        },
      }
    );

    return res.status(201).json({
      message: "Order placed successfully",
      orderId: order._id,
    });

  } catch (error) {
    console.error("PLACE ORDER ERROR:", error);

    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};


// ===============================
// GET MY ORDERS
// ===============================

export const getMyOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required",
      });
    }

    const orders = await Order.find({ userId })
      .populate("items.productId")
      .sort({ createdAt: -1 });

    return res.status(200).json(orders);

  } catch (error) {
    console.error("GET MY ORDERS ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};