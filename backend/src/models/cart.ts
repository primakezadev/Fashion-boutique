import mongoose, { Schema, Document, Types } from "mongoose";

export interface CartItem {
  productId: Types.ObjectId;
  quantity: number;
}

export interface CartDocument extends Document {
  userId: Types.ObjectId;
  items: mongoose.Types.DocumentArray<CartItem & Document>;
}

const CartItemSchema = new Schema<CartItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, default: 1 }
  },
  { _id: false }
);

const CartSchema = new Schema<CartDocument>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  items: {
    type: [CartItemSchema],
    default: []
  }
});

const Cart = mongoose.model<CartDocument>("Cart", CartSchema);

export default Cart;
