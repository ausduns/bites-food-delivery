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
  Minus,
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
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  if (!restaurant) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <p className="text-cream/50">Restaurant not found</p>
      </div>
    );
  }

  const items_ = menuItems[id] || [];
  const filtered = items_.filter((i) => i.category === activeCategory);
  const cartItemsFromHere = items.filter((i) => i.restaurantId === id);
  const cartCount = cartItemsFromHere.reduce((acc, i) => acc + i.quantity, 0);

  const handleAdd = (item: (typeof items_)[0]) => {
    addItem(item, restaurant.id, restaurant.name);
    setAddedIds((prev) => {
      const next = new Set(prev);
      next.add(item.id);
      setTimeout(() => {
        setAddedIds((p) => {
          const n = new Set(p);
          n.delete(item.id);
          return n;
        });
      }, 600);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <div className="relative h-72">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${restaurant.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent" />

        {/* Back button */}
        <div className="absolute left-4 top-4 z-10">
          <Link href="/">
            <div className="rounded-full bg-black/30 p-2 backdrop-blur-lg">
              <ChevronLeft size={22} className="text-white" />
            </div>
          </Link>
        </div>

        {/* Info overlay */}
        <div className="absolute left-0 right-0 top-4 text-center">
          <h1 className="font-heading text-2xl font-bold text-white drop-shadow-lg">
            {restaurant.name}
          </h1>
          <p className="mt-1 text-sm text-white/80">
            {restaurant.categories.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(" · ")}
          </p>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4">
          <div className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 backdrop-blur-lg text-white text-sm">
            <Star size={14} className="text-chart-3 fill-chart-3" />
            {restaurant.rating}
            <span className="text-white/60">
              ({restaurant.reviewCount.toLocaleString()})
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 backdrop-blur-lg text-white text-sm">
            <Clock size={14} />
            {restaurant.deliveryTime}
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 backdrop-blur-lg text-white text-sm">
            <Bike size={14} />
            {restaurant.deliveryFee}
          </div>
          <button className="ml-auto rounded-lg bg-black/40 p-2 backdrop-blur-lg">
            <Info size={16} className="text-white/70" />
          </button>
        </div>
      </div>

      {/* Menu category tabs */}
      <div className="no-scrollbar sticky top-0 z-30 flex gap-1 overflow-x-auto border-b border-chart-1 bg-bg px-4 py-3">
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
      <div className="px-4 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-3"
          >
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                className="flex gap-3 rounded-[18px] bg-card p-3"
              >
                {/* Item image */}
                <div
                  className="h-24 w-24 shrink-0 rounded-xl bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                />

                {/* Item info */}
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
                      onClick={() => handleAdd(item)}
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                        addedIds.has(item.id)
                          ? "bg-green-500 text-white"
                          : "bg-accent-deep text-white"
                      }`}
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

      {/* Sticky cart bar */}
      {cartCount > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-24 left-0 right-0 z-40 mx-auto max-w-lg px-4"
        >
          <Link href="/cart">
            <div className="flex items-center justify-between rounded-2xl bg-accent-deep px-5 py-4 shadow-2xl shadow-accent-deep/30">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white">
                  {cartCount}
                </div>
                <span className="font-heading text-base font-bold text-white">
                  View Cart
                </span>
              </div>
              <ShoppingBag size={20} className="text-white" />
            </div>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
