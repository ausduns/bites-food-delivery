"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Compass,
  Search,
  ShoppingBag,
  MapPin,
} from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

const tabs = [
  {
    href: "/",
    label: "Discover",
    icon: Compass,
  },
  {
    href: "/search",
    label: "Search",
    icon: Search,
  },
  {
    href: "/cart",
    label: "Cart",
    icon: ShoppingBag,
  },
  {
    href: "/tracking/ORD-8291",
    label: "Orders",
    icon: MapPin,
  },
];

export function BottomNav() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-lg">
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
                    layoutId="nav-indicator"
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
                      isActive
                        ? "text-accent-deep"
                        : "text-cream/40"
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
                    isActive
                      ? "text-accent-deep"
                      : "text-cream/40"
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
  );
}
