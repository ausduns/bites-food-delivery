"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Compass, Search, ShoppingBag, MapPin, User } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

const tabs = [
  { href: "/", label: "Discover", icon: Compass },
  { href: "/search", label: "Search", icon: Search },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
  { href: "/tracking/ORD-8291", label: "Orders", icon: MapPin },
];

export function Navigation() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <>
      {/* Desktop: top navbar */}
      <header className="hidden md:block sticky top-0 z-50 border-b border-chart-1 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-heading text-xl font-bold text-cream">
              Bites
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            {tabs.map((tab) => {
              const isActive =
                tab.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-accent-deep"
                      : "text-cream/60 hover:text-cream"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="desktop-nav"
                      className="absolute inset-0 rounded-lg bg-accent-deep/10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <tab.icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                  <span className="relative">{tab.label}</span>
                  {tab.label === "Cart" && itemCount > 0 && (
                    <span className="relative -ml-1 rounded-full bg-accent-deep px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 rounded-lg bg-card px-3 py-2 text-sm text-cream/60 hover:text-cream transition-colors border border-chart-1">
              <MapPin size={14} className="text-accent-deep" />
              42 Sunset Blvd
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-card border border-chart-1">
              <User size={16} className="text-cream/50" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile: bottom tabs */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="mx-3 mb-3 rounded-2xl border border-chart-1 bg-card/95 px-2 py-2 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-around">
            {tabs.map((tab) => {
              const isActive =
                tab.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="relative flex flex-col items-center gap-0.5 px-3 py-1"
                >
                  {isActive && (
                    <motion.div
                      layoutId="mobile-nav"
                      className="absolute inset-0 rounded-xl bg-accent-deep/15"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <div className="relative">
                    <tab.icon
                      size={22}
                      className={
                        isActive ? "text-accent-deep" : "text-cream/40"
                      }
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    {tab.label === "Cart" && itemCount > 0 && (
                      <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-deep px-1 text-[10px] font-bold text-white">
                        {itemCount}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-medium ${
                      isActive ? "text-accent-deep" : "text-cream/40"
                    }`}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
