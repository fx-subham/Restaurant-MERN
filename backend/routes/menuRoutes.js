
const express = require("express");
const router = express.Router();

const Menu = require("../models/Menu");

// POST - Add a new food item
router.post("/", async (req, res) => {
    try {
        const menu = await Menu.create(req.body);

        res.status(201).json({
            message: "Food item added successfully",    
            data: menu
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET - Retrieve all food items
router.get("/", async (req, res) => {
    try {
        const menus = await Menu.find();

        res.status(200).json(menus);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// PUT - Update food item
router.put("/:id", async (req, res) => {
    try {
        const menu = await Menu.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!menu) {
            return res.status(404).json({
                message: "Food item not found"
            });
        }

        res.status(200).json({
            message: "Food item updated successfully",
            data: menu
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE - Remove food item
router.delete("/:id", async (req, res) => {
    try {
        const menu = await Menu.findByIdAndDelete(req.params.id);

        if (!menu) {
            return res.status(404).json({
                message: "Food item not found"
            });
        }

        res.status(200).json({
            message: "Food item deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;

