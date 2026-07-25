"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Clock, Bike } from "lucide-react";
import { Restaurant } from "@/types";

interface Props {
  restaurant: Restaurant;
}

export function RestaurantRow({ restaurant }: Props) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <motion.div
        whileTap={{ scale: 0.98 }}
        className="flex gap-3 rounded-[18px] bg-card p-3"
      >
        {/* Image */}
        <div
          className="h-24 w-24 shrink-0 rounded-xl bg-cover bg-center"
          style={{ backgroundImage: `url(${restaurant.image})` }}
        />

        {/* Info */}
        <div className="flex flex-1 flex-col justify-center">
          <h3 className="font-heading text-base font-bold text-cream">
            {restaurant.name}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-cream/50">
            <span className="flex items-center gap-1">
              <Star size={12} className="text-chart-3 fill-chart-3" />
              {restaurant.rating}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {restaurant.deliveryTime}
            </span>
            <span className="flex items-center gap-1">
              <Bike size={12} />
              {restaurant.deliveryFee}
            </span>
            <span>{restaurant.distance}</span>
          </div>
          {restaurant.promotion && (
            <span className="mt-1.5 self-start rounded-md bg-accent-deep/15 px-2 py-0.5 text-[11px] font-medium text-accent">
              {restaurant.promotion}
            </span>
          )}
        </div>

        <div className="flex items-center">
          <div className="rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold text-chart-3">
            {restaurant.rating}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
