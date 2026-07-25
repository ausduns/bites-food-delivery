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
  const {
    items,
    itemCount,
    updateQuantity,
    removeItem,
    subtotal,
    deliveryFee,
    total,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center">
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
          className="mt-6 rounded-full bg-accent-deep px-8 py-3 text-sm font-semibold text-white hover:bg-accent transition-colors"
        >
          Browse Restaurants
        </Link>
      </div>
    );
  }

  const restaurantName = items[0]?.restaurantName;

  return (
    <div className="mx-auto max-w-4xl pt-4 sm:pt-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <Link href="/" className="shrink-0">
          <ChevronLeft size={24} className="text-cream" />
        </Link>
        <div>
          <h1 className="font-heading text-xl font-bold text-cream sm:text-2xl">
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

      {/* Desktop: two-column layout */}
      <div className="lg:flex lg:gap-8">
        {/* Left: items */}
        <div className="flex-1">
          {/* Delivery info */}
          <div className="mb-4 flex items-center gap-4 rounded-xl bg-card px-4 py-3">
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
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 flex gap-4 rounded-2xl bg-card p-4"
              >
                <div
                  className="h-24 w-24 shrink-0 rounded-xl bg-cover bg-center sm:h-28 sm:w-28"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="flex flex-1 flex-col justify-center">
                  <h3 className="font-heading text-sm font-bold text-cream sm:text-base">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-cream/50 sm:text-sm">
                    ${item.price.toFixed(2)} each
                  </p>
                  <span className="mt-1 font-heading text-base font-bold text-accent">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-cream/30 hover:text-accent-deep transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div className="flex items-center gap-3 rounded-full bg-muted px-3 py-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-cream/60 hover:text-cream"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-[20px] text-center text-sm font-bold text-cream">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-cream/60 hover:text-cream"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Special instructions */}
          <textarea
            placeholder="Special instructions for the restaurant..."
            className="mt-2 w-full resize-none rounded-xl bg-card border border-chart-1 px-4 py-3 text-sm text-cream placeholder:text-cream/30 outline-none focus:border-accent-deep transition-colors"
            rows={2}
          />
        </div>

        {/* Right: totals sidebar */}
        <div className="mt-4 lg:mt-0 lg:w-80 lg:shrink-0">
          <div className="sticky top-[73px] rounded-2xl bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-cream mb-4">
              Order Summary
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-cream/60">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-cream/60">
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

            <Link href="/tracking/ORD-8291">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-accent-deep py-3.5 font-heading text-sm font-bold text-white shadow-lg shadow-accent-deep/25 hover:bg-accent transition-colors"
              >
                <CreditCard size={18} />
                Place Order · ${total.toFixed(2)}
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
