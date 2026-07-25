"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ChevronLeft,
  Clock,
  Bike,
  Receipt,
  CreditCard,
} from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

export default function CartPage() {
  const { items, itemCount, updateQuantity, removeItem, subtotal, deliveryFee, total } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-card">
          <Receipt size={32} className="text-cream/30" />
        </div>
        <h1 className="font-heading text-xl font-bold text-cream">
          Your cart is empty
        </h1>
        <p className="mt-1 text-sm text-cream/50">
          Add items from a restaurant to get started
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-accent-deep px-8 py-3 text-sm font-semibold text-white"
        >
          Browse Restaurants
        </Link>
      </div>
    );
  }

  const restaurantName = items[0]?.restaurantName;

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <Link href="/">
          <ChevronLeft size={24} className="text-cream" />
        </Link>
        <div>
          <h1 className="font-heading text-lg font-bold text-cream">
            Your Cart
          </h1>
          {restaurantName && (
            <p className="text-xs text-cream/50">{restaurantName}</p>
          )}
        </div>
        <span className="ml-auto rounded-full bg-card px-3 py-1 text-xs font-medium text-cream/60">
          {itemCount} item{itemCount !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Delivery info */}
      <div className="mx-4 mb-4 flex items-center gap-4 rounded-xl bg-card px-4 py-3">
        <div className="flex items-center gap-1.5 text-xs text-cream/70">
          <Clock size={14} className="text-accent" />
          25-35 min
        </div>
        <div className="flex items-center gap-1.5 text-xs text-cream/70">
          <Bike size={14} className="text-accent" />
          ${deliveryFee.toFixed(2)} delivery
        </div>
      </div>

      {/* Cart items */}
      <div className="px-4">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-3 flex gap-3 rounded-[18px] bg-card p-3"
            >
              <div
                className="h-20 w-20 shrink-0 rounded-xl bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="flex flex-1 flex-col justify-center">
                <h3 className="font-heading text-sm font-bold text-cream">
                  {item.name}
                </h3>
                <span className="mt-0.5 font-heading text-sm font-bold text-accent">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => removeItem(item.id)}>
                  <Trash2 size={14} className="text-cream/30 hover:text-accent-deep transition-colors" />
                </button>
                <div className="flex items-center gap-2 rounded-full bg-muted px-2 py-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-cream/60 hover:text-cream"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="min-w-[16px] text-center text-sm font-semibold text-cream">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-cream/60 hover:text-cream"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Special instructions */}
      <div className="mx-4 mb-4">
        <textarea
          placeholder="Special instructions for the restaurant..."
          className="w-full resize-none rounded-xl bg-card border border-chart-1 px-4 py-3 text-sm text-cream placeholder:text-cream/30 outline-none focus:border-accent-deep transition-colors"
          rows={2}
        />
      </div>

      {/* Totals */}
      <div className="mx-4 rounded-2xl bg-card p-4">
        <div className="flex justify-between text-sm text-cream/70">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm text-cream/70">
          <span>Delivery Fee</span>
          <span>${deliveryFee.toFixed(2)}</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-chart-1 pt-3">
          <span className="font-heading text-base font-bold text-cream">
            Total
          </span>
          <span className="font-heading text-base font-bold text-cream">
            ${total.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Checkout button */}
      <div className="p-4">
        <Link href={`/tracking/ORD-8291`}>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              // Clear cart after "placing order" for demo
              setTimeout(() => {
                items.forEach((i) => removeItem(i.id));
              }, 100);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent-deep py-4 font-heading text-base font-bold text-white shadow-xl shadow-accent-deep/30"
          >
            <CreditCard size={20} />
            Place Order · ${total.toFixed(2)}
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
