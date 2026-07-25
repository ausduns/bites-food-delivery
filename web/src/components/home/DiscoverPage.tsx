"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronDown, Star, Clock, Bike } from "lucide-react";
import Link from "next/link";
import { categories, restaurants } from "@/data";

const tap = { scale: 0.98 };

export function DiscoverPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = selectedCategory
    ? restaurants.filter((r) => r.categories.includes(selectedCategory))
    : restaurants;
  const featured = filtered.filter((r) => r.isPromoted);
  const nearby = filtered.filter((r) => !r.isPromoted);

  return (
    <div className="space-y-8">
      {/* Hero section */}
      <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-end sm:justify-between sm:pt-10">
        <div>
          <h1 className="font-heading text-3xl font-bold text-cream sm:text-4xl">
            What are you{" "}
            <span className="text-accent-deep">craving</span> today?
          </h1>
          <p className="mt-2 text-sm text-cream/50">
            Fast delivery from the best local restaurants
          </p>
        </div>
        <button className="flex items-center gap-2 self-start rounded-xl bg-card border border-chart-1 px-4 py-2.5 text-sm text-cream/70 hover:text-cream transition-colors">
          <MapPin size={15} className="text-accent-deep" />
          42 Sunset Blvd
          <ChevronDown size={14} className="text-cream/30" />
        </button>
      </div>

      {/* Category pills */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              whileTap={tap}
              onClick={() => setSelectedCategory(isActive ? null : cat.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent-deep text-white shadow-lg shadow-accent-deep/25"
                  : "bg-card text-cream/70 hover:text-cream border border-chart-1"
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Featured carousel */}
      {featured.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-cream sm:text-xl">
              Popular Now
            </h2>
            <span className="text-xs text-cream/40">{featured.length} featured</span>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
            {featured.map((r, i) => (
              <Link
                key={r.id}
                href={`/restaurant/${r.id}`}
                className="group relative w-72 shrink-0 overflow-hidden rounded-2xl sm:w-auto"
              >
                <motion.div whileTap={tap} className="h-56">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${r.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  {r.promotion && (
                    <div className="absolute left-3 top-3 rounded-lg bg-accent-deep px-2.5 py-1 text-xs font-semibold text-white">
                      {r.promotion}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-heading text-lg font-bold text-cream">
                      {r.name}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-cream/60">
                      <span className="flex items-center gap-1">
                        <Star size={12} className="text-chart-3 fill-chart-3" />
                        {r.rating}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {r.deliveryTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bike size={12} />
                        {r.deliveryFee}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Nearby grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-cream sm:text-xl">
            {selectedCategory ? "Results" : "Nearby Restaurants"}
          </h2>
          <span className="text-xs text-cream/40">{nearby.length} places</span>
        </div>

        {/* Desktop: grid | Mobile: stacked list */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {nearby.map((r) => (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Link href={`/restaurant/${r.id}`}>
                  <motion.div
                    whileTap={tap}
                    className="group flex gap-3 rounded-2xl bg-card p-3 transition-colors hover:bg-card/80 sm:flex-col sm:gap-0 sm:p-0"
                  >
                    {/* Image */}
                    <div
                      className="h-24 w-24 shrink-0 rounded-xl bg-cover bg-center sm:h-44 sm:w-full sm:rounded-b-none sm:rounded-t-2xl"
                      style={{ backgroundImage: `url(${r.image})` }}
                    />
                    <div className="flex flex-1 flex-col justify-center sm:p-4">
                      <h3 className="font-heading text-base font-bold text-cream">
                        {r.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-cream/50">
                        <span className="flex items-center gap-1">
                          <Star size={12} className="text-chart-3 fill-chart-3" />
                          {r.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {r.deliveryTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Bike size={12} />
                          {r.deliveryFee}
                        </span>
                        <span>{r.distance}</span>
                      </div>
                      {r.promotion && (
                        <span className="mt-2 self-start rounded-md bg-accent-deep/15 px-2 py-0.5 text-[11px] font-medium text-accent">
                          {r.promotion}
                        </span>
                      )}
                    </div>
                    {/* Rating badge - visible on both */}
                    <div className="hidden sm:absolute sm:right-3 sm:top-3 sm:block">
                      <span className="rounded-lg bg-black/40 px-2.5 py-1 text-xs font-bold text-chart-3 backdrop-blur">
                        {r.rating}
                      </span>
                    </div>
                    {/* Mobile rating */}
                    <div className="flex items-center sm:hidden">
                      <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-bold text-chart-3">
                        {r.rating}
                      </span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-cream/40">
            <p className="text-lg">No restaurants found</p>
            <p className="mt-1 text-sm">Try a different category</p>
          </div>
        )}
      </section>
    </div>
  );
}
