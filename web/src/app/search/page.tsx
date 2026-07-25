"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Clock, ArrowUpLeft, Star, Bike } from "lucide-react";
import Link from "next/link";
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
    <div className="min-h-screen">
      {/* Search header */}
      <div className="mx-auto max-w-2xl pt-6 sm:pt-10">
        <div
          className={`flex items-center gap-3 rounded-2xl border px-5 py-4 transition-colors ${
            isFocused
              ? "border-accent-deep bg-input"
              : "border-chart-1 bg-input"
          }`}
        >
          <Search size={20} className="text-cream/40 shrink-0" />
          <input
            type="text"
            placeholder="Search restaurants, cuisines, dishes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="flex-1 bg-transparent text-base text-cream placeholder:text-cream/30 outline-none"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X size={18} className="text-cream/40" />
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
            className="mx-auto mt-6 max-w-2xl"
          >
            <p className="mb-4 text-xs text-cream/50">
              {results.length} restaurant{results.length !== 1 ? "s" : ""} found
            </p>
            <div className="grid grid-cols-1 gap-3">
              {results.map((r) => (
                <Link key={r.id} href={`/restaurant/${r.id}`}>
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="flex gap-4 rounded-2xl bg-card p-4 transition-colors hover:bg-card/80"
                  >
                    <div
                      className="h-24 w-24 shrink-0 rounded-xl bg-cover bg-center sm:h-28 sm:w-28"
                      style={{ backgroundImage: `url(${r.image})` }}
                    />
                    <div className="flex flex-1 flex-col justify-center">
                      <h3 className="font-heading text-base font-bold text-cream">
                        {r.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-cream/40">
                        {r.categories
                          .map((c) => c.charAt(0).toUpperCase() + c.slice(1))
                          .join(" · ")}
                      </p>
                      <div className="mt-2 flex items-center gap-4 text-xs text-cream/50">
                        <span className="flex items-center gap-1">
                          <Star size={12} className="text-chart-3 fill-chart-3" />
                          {r.rating}
                        </span>
                        <span>{r.deliveryTime}</span>
                        <span className="flex items-center gap-1">
                          <Bike size={12} />
                          {r.deliveryFee}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="rounded-lg bg-muted px-3 py-1.5 text-sm font-bold text-chart-3">
                        {r.rating}
                      </span>
                    </div>
                  </motion.div>
                </Link>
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
            className="mx-auto mt-8 max-w-2xl"
          >
            {/* Recent searches */}
            <section className="mb-10">
              <h2 className="mb-3 font-heading text-xs font-semibold text-cream/50 uppercase tracking-wider">
                Recent Searches
              </h2>
              <div className="space-y-1">
                {recentSearches.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-cream/70 hover:text-cream hover:bg-card transition-colors"
                  >
                    <Clock size={16} className="text-cream/30" />
                    {s}
                    <ArrowUpLeft size={14} className="ml-auto text-cream/20" />
                  </button>
                ))}
              </div>
            </section>

            {/* Browse by category */}
            <section>
              <h2 className="mb-3 font-heading text-xs font-semibold text-cream/50 uppercase tracking-wider">
                Browse Cuisines
              </h2>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {categories.map((cat) => (
                  <motion.button
                    key={cat.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setQuery(cat.name)}
                    className="flex items-center gap-3 rounded-xl bg-card p-4 text-left border border-chart-1 hover:border-accent-deep/30 transition-colors"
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
