import type  { Request, Response } from "express";
import * as cartService from "../services/cart.service.ts";

export const add = async (req: any, res: Response) => {
  const cart = await cartService.addToCart(
    req.user.id,
    req.body.productId
  );
  res.json(cart);
};

export const get = async (req: any, res: Response) => {
  const cart = await cartService.getCart(req.user.id);
  res.json(cart);
};
export const remove = async (req: any, res: Response) => {
  const cart = await cartService.removeFromCart(
    req.user.id,
    req.body.productId
  );
  res.json(cart);
};

export const update = async (req: any, res: Response) => {
  const cart = await cartService.updateQuantity(
    req.user.id,
    req.body.productId,
    req.body.quantity
  );
  res.json(cart);
};

export const clear = async (req: any, res: Response) => {
  const cart = await cartService.clearCart(req.user.id);
  res.json(cart);
};