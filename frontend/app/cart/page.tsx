"use client";
import { useState } from "react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Classic White Shirt", price: 40, quantity: 1, image: "/images/shirt.jpg" },
    { id: 2, name: "Denim Jacket", price: 80, quantity: 2, image: "/images/demin.jpg" },
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {/* Cart Items */}
      <div className="space-y-6">
        {cartItems.map(item => (
          <div key={item.id} className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-600">${item.price}</p>
              </div>
            </div>

            {/* Quantity controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => updateQuantity(item.id, -1)}
                className="px-2 py-1 border rounded"
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, 1)}
                className="px-2 py-1 border rounded"
              >
                +
              </button>
            </div>

            {/* Subtotal + Remove */}
            <div className="flex items-center gap-6">
              <p className="font-semibold">${item.price * item.quantity}</p>
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-12 border-t pt-6">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <p className="text-gray-700 mb-2">Subtotal: ${subtotal}</p>
        <p className="text-gray-700 mb-6">Shipping & taxes calculated at checkout</p>

        <div className="flex gap-4">
          <a href="/shop" className="px-6 py-2 border rounded hover:bg-gray-100">
            Continue Shopping
          </a>
          <a href="/checkout" className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Checkout
          </a>
        </div>
      </div>
    </div>
  );
}