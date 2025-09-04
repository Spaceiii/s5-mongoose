import mongoose from "mongoose";
import { ProductSchema } from "../models/models.js";

const Product = mongoose.model("Product", ProductSchema);

export const addNewProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).send(savedProduct);
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: err.message || "Some error occurred while creating the Product." });
  }
}

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).send(products);
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: err.message || "Some error occurred while retrieving products." });
  }
}

export const getProductByName = async (req, res) => {
  try {
    const product = await Product.findOne({ name: req.params.productName });
    if (product) {
      res.status(200).send(product);
    } else {
      res.status(404).send({ message: "Product not found" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: err.message || "Some error occurred while retrieving the product." });
  }
}

export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findOneAndUpdate(
      { name: req.params.productName },
      req.body,
      { new: true }
    );
    if (updatedProduct) {
      res.status(200).send(updatedProduct);
    } else {
      res.status(404).send({ message: "Product not found" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: err.message || "Some error occurred while updating the product." });
  }
}

export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findOneAndDelete({ name: req.params.productName });
    if (deletedProduct) {
      res.status(200).send({ message: "Product deleted successfully" });
    } else {
      res.status(404).send({ message: "Product not found" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: err.message || "Some error occurred while deleting the product." });
  }
}