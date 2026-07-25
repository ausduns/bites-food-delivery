"use client";

import { use, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Star,
  Clock,
  Bike,
  ChevronLeft,
  Info,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { restaurants, menuItems } from "@/data";

const menuCategories = ["Popular", "Starters", "Mains", "Desserts", "Drinks"];

export default function RestaurantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const restaurant = restaurants.find((r) => r.id === id);
  const { addItem, items } = useCart();
  const [activeCategory, setActiveCategory] = useState("Popular");

  if (!restaurant) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-cream/50">Restaurant not found</p>
      </div>
    );
  }

  const menu = menuItems[id] || [];
  const filtered = menu.filter((i) => i.category === activeCategory);
  const cartFromHere = items.filter((i) => i.restaurantId === id);
  const cartCount = cartFromHere.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div>
      {/* Hero banner - full width */}
      <div className="relative -mx-4 h-64 overflow-hidden sm:-mx-6 sm:h-80 lg:-mx-8 lg:rounded-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${restaurant.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
        <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
          <Link href="/">
            <div className="rounded-full bg-black/30 p-2 backdrop-blur-lg">
              <ChevronLeft size={22} className="text-white" />
            </div>
          </Link>
        </div>
        <div className="absolute left-0 right-0 top-12 text-center sm:top-16">
          <h1 className="font-heading text-2xl font-bold text-white drop-shadow-lg sm:text-3xl">
            {restaurant.name}
          </h1>
          <p className="mt-1 text-sm text-white/70 sm:text-base">
            {restaurant.categories
              .map((c) => c.charAt(0).toUpperCase() + c.slice(1))
              .join(" · ")}
          </p>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 sm:bottom-6 sm:left-6 sm:right-6">
          <div className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 text-sm text-white backdrop-blur-lg">
            <Star size={14} className="text-chart-3 fill-chart-3" />
            {restaurant.rating}
            <span className="text-white/50">
              ({restaurant.reviewCount.toLocaleString()})
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 text-sm text-white backdrop-blur-lg">
            <Clock size={14} />
            {restaurant.deliveryTime}
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 text-sm text-white backdrop-blur-lg">
            <Bike size={14} />
            {restaurant.deliveryFee}
          </div>
          <button className="ml-auto rounded-lg bg-black/40 p-2 backdrop-blur-lg">
            <Info size={16} className="text-white/70" />
          </button>
        </div>
      </div>

      {/* Layout: menu on left, order summary on right (desktop) */}
      <div className="lg:flex lg:gap-8">
        {/* Menu column */}
        <div className="flex-1">
          {/* Category tabs */}
          <div className="no-scrollbar sticky top-[57px] z-30 flex gap-1 overflow-x-auto border-b border-chart-1 bg-bg py-3">
            {menuCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-accent-deep text-white"
                    : "text-cream/60 hover:text-cream"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu items */}
          <div className="py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {filtered.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    className="flex gap-3 rounded-2xl bg-card p-3"
                  >
                    <div
                      className="h-24 w-24 shrink-0 rounded-xl bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="flex flex-1 flex-col justify-center">
                      <h3 className="font-heading text-sm font-bold text-cream">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-cream/50 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-heading text-base font-bold text-accent">
                          ${item.price.toFixed(2)}
                        </span>
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() =>
                            addItem(item, restaurant.id, restaurant.name)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-deep text-white transition-colors hover:bg-accent"
                        >
                          <Plus size={16} strokeWidth={2.5} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Order sidebar - desktop only */}
        {cartCount > 0 && (
          <div className="hidden lg:block lg:w-80 lg:shrink-0">
            <div className="sticky top-[73px] rounded-2xl bg-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag size={18} className="text-accent-deep" />
                <h3 className="font-heading text-sm font-bold text-cream">
                  Your Order
                </h3>
                <span className="ml-auto rounded-full bg-accent-deep px-2 py-0.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              </div>
              <div className="space-y-3">
                {cartFromHere.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-cream/60">
                      {item.quantity}× {item.name}
                    </span>
                    <span className="text-cream/80 font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 border-t border-chart-1 pt-3 flex justify-between">
                <span className="font-heading text-sm font-bold text-cream">Total</span>
                <span className="font-heading text-sm font-bold text-cream">
                  $
                  {cartFromHere
                    .reduce((acc, i) => acc + i.price * i.quantity, 0)
                    .toFixed(2)}
                </span>
              </div>
              <Link href="/cart">
                <button className="mt-4 w-full rounded-xl bg-accent-deep py-3 font-heading text-sm font-bold text-white hover:bg-accent transition-colors">
                  View Cart
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Cart bar - mobile only */}
      {cartCount > 0 && (
        <div className="fixed bottom-20 left-0 right-0 z-40 px-4 lg:hidden">
          <Link href="/cart">
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              className="flex items-center justify-between rounded-2xl bg-accent-deep px-5 py-4 shadow-2xl shadow-accent-deep/30"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white">
                  {cartCount}
                </span>
                <span className="font-heading text-base font-bold text-white">
                  View Cart
                </span>
              </div>
              <ShoppingBag size={20} className="text-white" />
            </motion.div>
          </Link>
        </div>
      )}
    </div>
  );
}
