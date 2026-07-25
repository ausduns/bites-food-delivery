"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronDown } from "lucide-react";
import Link from "next/link";
import { CategoryPills } from "@/components/home/CategoryPills";
import { RestaurantCard } from "@/components/home/RestaurantCard";
import { RestaurantRow } from "@/components/home/RestaurantRow";
import { restaurants } from "@/data";

export function DiscoverPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = selectedCategory
    ? restaurants.filter((r) => r.categories.includes(selectedCategory))
    : restaurants;

  const featured = filtered.filter((r) => r.isPromoted);
  const nearby = filtered.filter((r) => !r.isPromoted);

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-bg/80 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <div>
            <p className="text-xs text-cream/50">Deliver to</p>
            <button className="flex items-center gap-1 text-base font-semibold text-cream">
              <MapPin size={16} className="text-accent-deep" />
              42 Sunset Blvd
              <ChevronDown size={14} className="text-cream/40" />
            </button>
          </div>
          <Link href="/cart">
            <div className="rounded-full bg-card p-2.5">
              <img
                src="https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=40&h=40&fit=crop&crop=face"
                alt="Profile"
                className="h-7 w-7 rounded-full object-cover"
              />
            </div>
          </Link>
        </div>
      </div>

      <div className="space-y-6">
        {/* Hero greeting */}
        <div className="px-4">
          <h1 className="font-heading text-2xl font-bold text-cream">
            What are you{" "}
            <span className="text-accent-deep">craving</span> today?
          </h1>
        </div>

        {/* Category pills */}
        <CategoryPills
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Featured carousel */}
        {featured.length > 0 && (
          <section>
            <div className="mb-3 flex items-center justify-between px-4">
              <h2 className="font-heading text-lg font-bold text-cream">
                Popular Now
              </h2>
            </div>
            <div className="no-scrollbar flex gap-3 overflow-x-auto px-4">
              {featured.map((r) => (
                <div key={r.id} className="w-72 shrink-0">
                  <RestaurantCard restaurant={r} featured />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Nearby list */}
        <section>
          <div className="mb-3 flex items-center justify-between px-4">
            <h2 className="font-heading text-lg font-bold text-cream">
              {selectedCategory ? "Results" : "Nearby"}
            </h2>
            <span className="text-xs text-cream/50">
              {nearby.length} places
            </span>
          </div>
          <motion.div
            className="flex flex-col gap-3 px-4"
            layout
          >
            {nearby.map((r) => (
              <motion.div key={r.id} layout>
                <RestaurantRow restaurant={r} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-cream/40">
            <p className="text-lg">No restaurants found</p>
            <p className="mt-1 text-sm">Try a different category</p>
          </div>
        )}
      </div>
    </div>
  );
}
