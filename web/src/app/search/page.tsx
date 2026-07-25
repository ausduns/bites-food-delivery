"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Clock, ArrowUpLeft } from "lucide-react";
import { RestaurantRow } from "@/components/home/RestaurantRow";
import { restaurants, categories } from "@/data";

const recentSearches = [
  "Sushi near me",
  "Pizza delivery",
  "Healthy bowls",
  "Late night burgers",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const results =
    query.length > 0
      ? restaurants.filter(
          (r) =>
            r.name.toLowerCase().includes(query.toLowerCase()) ||
            r.categories.some((c) =>
              c.toLowerCase().includes(query.toLowerCase())
            )
        )
      : [];

  return (
    <div className="min-h-screen bg-bg">
      {/* Search header */}
      <div className="sticky top-0 z-40 bg-bg px-4 pt-4 pb-3">
        <div
          className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
            isFocused
              ? "border-accent-deep bg-input"
              : "border-chart-1 bg-input"
          }`}
        >
          <Search size={18} className="text-cream/40 shrink-0" />
          <input
            type="text"
            placeholder="Search restaurants, cuisines..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="flex-1 bg-transparent text-sm text-cream placeholder:text-cream/30 outline-none"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X size={16} className="text-cream/40" />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {query.length > 0 ? (
          /* Search results */
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4"
          >
            <p className="mb-3 text-xs text-cream/50">
              {results.length} restaurant{results.length !== 1 ? "s" : ""} found
            </p>
            <div className="flex flex-col gap-3">
              {results.map((r) => (
                <RestaurantRow key={r.id} restaurant={r} />
              ))}
            </div>
            {results.length === 0 && (
              <div className="py-20 text-center text-cream/40">
                <p className="text-lg">No results for &ldquo;{query}&rdquo;</p>
                <p className="mt-1 text-sm">Try a different search</p>
              </div>
            )}
          </motion.div>
        ) : (
          /* Browse state */
          <motion.div
            key="browse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4"
          >
            {/* Recent searches */}
            <section className="mb-8">
              <h2 className="mb-3 font-heading text-sm font-semibold text-cream/50 uppercase tracking-wider">
                Recent
              </h2>
              <div className="space-y-1">
                {recentSearches.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-cream/70 hover:text-cream hover:bg-card transition-colors"
                  >
                    <Clock size={16} className="text-cream/30" />
                    {s}
                    <ArrowUpLeft
                      size={14}
                      className="ml-auto text-cream/20"
                    />
                  </button>
                ))}
              </div>
            </section>

            {/* Browse by category */}
            <section>
              <h2 className="mb-3 font-heading text-sm font-semibold text-cream/50 uppercase tracking-wider">
                Browse Cuisines
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <motion.button
                    key={cat.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setQuery(cat.name)}
                    className="flex items-center gap-3 rounded-xl bg-card p-3.5 text-left border border-chart-1 hover:border-accent-deep/30 transition-colors"
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-sm font-medium text-cream/80">
                      {cat.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
