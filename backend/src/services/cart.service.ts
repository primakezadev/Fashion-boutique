import mongoose from "mongoose";
import Cart, { CartDocument } from "../models/cart.js";

export const addToCart = async (
  userId: string,
  productId: string
): Promise<CartDocument> => {
  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }

  const item = cart.items.find(i => i.productId.toString() === productId);

  if (item) {
    item.quantity += 1; 
  } else {
    cart.items.push({
      productId: new mongoose.Types.ObjectId(productId),
      quantity: 1
    });
  }

  await cart.save();
  return cart;
};

export const getCart = async (userId: string): Promise<CartDocument | null> => {
  return await Cart.findOne({ userId }).populate("items.productId");
};

export const removeFromCart = async (
  userId: string,
  productId: string
): Promise<CartDocument> => {
  const cart = await Cart.findOne({ userId });
  if (!cart) throw new Error("Cart not found");

  cart.items = cart.items.filter(item => item.productId.toString() !== productId);
  await cart.save();
  return cart;
};

export const updateQuantity = async (
  userId: string,
  productId: string,
  quantity: number
): Promise<CartDocument> => {
  const cart = await Cart.findOne({ userId });
  if (!cart) throw new Error("Cart not found");

  const item = cart.items.find(i => i.productId.toString() === productId);
  if (!item) throw new Error("Item not found");

  item.quantity = quantity;
  await cart.save();
  return cart;
};

export const clearCart = async (userId: string): Promise<CartDocument> => {
  const cart = await Cart.findOne({ userId });
  if (!cart) throw new Error("Cart not found");

  cart.items = [];
  await cart.save();
  return cart;
};
