"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { categories } from "@/data";
import { cn } from "@/lib/utils";

interface Props {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export function CategoryPills({ selected, onSelect }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="no-scrollbar flex gap-2 overflow-x-auto px-4"
    >
      {categories.map((cat) => {
        const isActive = selected === cat.id;
        return (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(isActive ? null : cat.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-accent-deep text-white shadow-lg shadow-accent-deep/25"
                : "bg-card text-cream/70 hover:text-cream border border-chart-1"
            )}
          >
            <span className="text-base">{cat.icon}</span>
            <span>{cat.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
