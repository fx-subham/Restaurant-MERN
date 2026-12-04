const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Menu = require("../models/Menu");

// Place a new order
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { customerName, phone, address, items } = req.body;

    // Validate customer details
    if (!customerName || !phone || !address || !items || items.length === 0) {
      return res.status(400).json({
        message: "Please provide all required details.",
      });
    }

    // Fetch actual food prices from MongoDB
    const orderItems = [];

    for (const item of items) {
      const food = await Menu.findById(item._id);

      if (!food || !food.isAvailable) {
        return res.status(400).json({
          message: "A selected food item is unavailable.",
        });
      }

      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({
          message: "Invalid item quantity.",
        });
      }

      orderItems.push({
        name: food.name,
        price: food.price,
        quantity: item.quantity,
      });
    }

    // Calculate total using database prices
    const totalPrice = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      customerName,
      phone,
      address,
      items: orderItems,
      totalPrice,
    });
    console.log("ORDER SAVED:", order._id);
    console.log("DATABASE:", Order.db.name);
    console.log("COLLECTION:", Order.collection.name);

    res.status(201).json({
      message: "Order placed successfully!",
      data: order,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get all orders
router.get("/", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
