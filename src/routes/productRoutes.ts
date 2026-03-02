import { Router } from "express";
import Product from "../models/Product";

const router = Router();

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// Add a new product (Admin only - you can extend later with authMiddleware)
router.post("/", async (req, res) => {
  try {
    const { name, price, category, description, image } = req.body;
    const product = new Product({ name, price, category, description, image });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: "Error creating product" });
  }
});

export default router;
