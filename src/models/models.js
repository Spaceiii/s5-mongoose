import mongoose from 'mongoose';

const Schema = mongoose.Schema;

export const ProductSchema = new Schema({
  name: { type: String, required: "Enter product name" },
  description: { type: String, required: "Enter description" },
  price: { type: Number, required: "Enter product price" },

  category: { type: String },
  createdAt: { type: Date, default: Date.now },
})