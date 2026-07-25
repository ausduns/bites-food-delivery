"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Clock, Bike } from "lucide-react";
import { Restaurant } from "@/types";

interface Props {
  restaurant: Restaurant;
  featured?: boolean;
}

export function RestaurantCard({ restaurant, featured }: Props) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <motion.div
        whileTap={{ scale: 0.98 }}
        className={`group relative overflow-hidden rounded-[18px] bg-card ${
          featured ? "h-64" : "h-48"
        }`}
      >
        {/* Full-bleed image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${restaurant.image})` }}
        />

        {/* Gradient scrim for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

        {/* Promo badge */}
        {restaurant.promotion && (
          <div className="absolute left-3 top-3 rounded-lg bg-accent-deep px-2.5 py-1 text-xs font-semibold text-white shadow-lg">
            {restaurant.promotion}
          </div>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-heading text-lg font-bold text-cream leading-tight">
            {restaurant.name}
          </h3>

          <div className="mt-1.5 flex items-center gap-3 text-xs text-cream/70">
            <span className="flex items-center gap-1">
              <Star size={13} className="text-chart-3 fill-chart-3" />
              {restaurant.rating}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {restaurant.deliveryTime}
            </span>
            <span className="flex items-center gap-1">
              <Bike size={13} />
              {restaurant.deliveryFee}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
