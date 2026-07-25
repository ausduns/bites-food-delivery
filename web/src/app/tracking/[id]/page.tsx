"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronLeft,
  CheckCircle2,
  Circle,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Star,
  ShoppingBag,
} from "lucide-react";

const steps = [
  {
    key: "confirmed" as const,
    label: "Order Confirmed",
    time: "12:05 PM",
    done: true,
  },
  {
    key: "preparing" as const,
    label: "Preparing",
    time: "12:10 PM",
    done: true,
  },
  {
    key: "on-the-way" as const,
    label: "On the Way",
    time: "12:45 PM",
    done: false,
    current: true,
  },
  {
    key: "delivered" as const,
    label: "Delivered",
    time: "~12:55 PM",
    done: false,
  },
];

const deliveryPerson = {
  name: "Marcus",
  rating: 4.9,
  vehicle: "Bicycle",
  image:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
};

export default function TrackingPage() {
  return (
    <div className="mx-auto max-w-5xl pt-4 sm:pt-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <Link href="/">
          <ChevronLeft size={24} className="text-cream" />
        </Link>
        <div>
          <h1 className="font-heading text-xl font-bold text-cream sm:text-2xl">
            Track Order
          </h1>
          <p className="text-xs text-cream/50">ORD-8291 · Truffle & Thyme</p>
        </div>
      </div>

      {/* Desktop: three-column layout | Mobile: stacked */}
      <div className="lg:flex lg:gap-6">
        {/* Map column */}
        <div className="lg:flex-1">
          <div className="mb-6 overflow-hidden rounded-2xl bg-card">
            {/* Simulated map */}
            <div className="relative h-64 sm:h-80">
              {/* Grid lines */}
              <div className="absolute inset-0 bg-chart-1">
                <div className="absolute left-1/4 top-0 h-full w-px bg-cream/5" />
                <div className="absolute left-1/2 top-0 h-full w-px bg-cream/5" />
                <div className="absolute left-3/4 top-0 h-full w-px bg-cream/5" />
                <div className="absolute left-0 top-1/3 h-px w-full bg-cream/5" />
                <div className="absolute left-0 top-2/3 h-px w-full bg-cream/5" />

                {/* Restaurant */}
                <div className="absolute bottom-10 left-8 flex flex-col items-center">
                  <div className="rounded-full bg-accent p-2 shadow-lg shadow-accent/30">
                    <MapPin size={16} className="text-white fill-white" />
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-cream/50">
                    Truffle & Thyme
                  </span>
                </div>

                {/* Rider */}
                <motion.div
                  className="absolute right-16 top-16 flex flex-col items-center"
                  animate={{ x: [-5, 5, -5], y: [-3, 3, -3] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="rounded-full bg-chart-2 p-2 shadow-lg shadow-chart-2/30">
                    <ShoppingBag size={16} className="text-white" />
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-cream/50">
                    Marcus
                  </span>
                </motion.div>

                {/* You */}
                <div className="absolute bottom-4 right-4 flex flex-col items-center">
                  <div className="rounded-full bg-cream/15 p-2">
                    <MapPin size={16} className="text-cream/50" />
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-cream/50">
                    You
                  </span>
                </div>

                {/* Route line */}
                <svg
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <line
                    x1="70%"
                    y1="55%"
                    x2="22%"
                    y2="78%"
                    stroke="#fd8b4e"
                    strokeWidth="2"
                    strokeDasharray="8,6"
                    opacity="0.5"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Driver card - visible on desktop in sidebar, on mobile below map */}
          <div className="lg:hidden mb-6 flex items-center gap-3 rounded-2xl bg-card p-4">
            <div
              className="h-12 w-12 shrink-0 rounded-full bg-cover bg-center"
              style={{ backgroundImage: `url(${deliveryPerson.image})` }}
            />
            <div className="flex-1">
              <p className="text-sm font-semibold text-cream">
                {deliveryPerson.name}
              </p>
              <div className="flex items-center gap-1 text-xs text-cream/50">
                <Star size={11} className="text-chart-3 fill-chart-3" />
                {deliveryPerson.rating} · {deliveryPerson.vehicle}
              </div>
            </div>
            <div className="flex gap-2">
              <button className="rounded-full bg-chart-1 p-2.5 hover:bg-input transition-colors">
                <MessageCircle size={18} className="text-cream/60" />
              </button>
              <button className="rounded-full bg-accent-deep p-2.5">
                <Phone size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* ETA */}
          <div className="mb-6 flex items-center gap-3 rounded-2xl bg-accent-deep/10 border border-accent-deep/20 px-4 py-4">
            <Clock size={20} className="text-accent-deep" />
            <div>
              <p className="text-sm font-semibold text-cream">
                Arriving in 8-12 min
              </p>
              <p className="text-xs text-cream/50">Estimated by 12:45 PM</p>
            </div>
          </div>

          {/* Order status timeline */}
          <div>
            <h2 className="mb-4 font-heading text-xs font-semibold text-cream/50 uppercase tracking-wider">
              Order Status
            </h2>
            <div className="relative">
              {steps.map((step, i) => (
                <div
                  key={step.key}
                  className="relative flex gap-4 pb-8 last:pb-0"
                >
                  {i < steps.length - 1 && (
                    <div className="absolute left-3 top-6 h-full w-px">
                      <div
                        className={`h-full w-px ${
                          step.done ? "bg-accent-deep" : "bg-chart-1"
                        }`}
                      />
                    </div>
                  )}
                  <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center">
                    {step.done ? (
                      <CheckCircle2
                        size={22}
                        className="text-accent-deep"
                      />
                    ) : step.current ? (
                      <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Circle
                          size={22}
                          className="text-accent-deep fill-accent-deep"
                        />
                      </motion.div>
                    ) : (
                      <Circle size={22} className="text-chart-1" />
                    )}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        step.done || step.current
                          ? "text-cream"
                          : "text-cream/25"
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="text-xs text-cream/40">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar - desktop only */}
        <div className="lg:w-80 lg:shrink-0">
          {/* Driver card (desktop) */}
          <div className="hidden lg:block mb-4 rounded-2xl bg-card p-4">
            <div className="flex items-center gap-3">
              <div
                className="h-12 w-12 shrink-0 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url(${deliveryPerson.image})` }}
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-cream">
                  {deliveryPerson.name}
                </p>
                <div className="flex items-center gap-1 text-xs text-cream/50">
                  <Star size={11} className="text-chart-3 fill-chart-3" />
                  {deliveryPerson.rating} · {deliveryPerson.vehicle}
                </div>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-chart-1 py-2.5 text-xs font-medium text-cream/70 hover:text-cream hover:bg-input transition-colors">
                <MessageCircle size={14} />
                Chat
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-deep py-2.5 text-xs font-bold text-white hover:bg-accent transition-colors">
                <Phone size={14} />
                Call
              </button>
            </div>
          </div>

          {/* Order summary */}
          <div className="rounded-2xl bg-card p-5 mb-4">
            <h3 className="mb-3 font-heading text-sm font-bold text-cream">
              Order Summary
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-cream/60">
                <span>1× Truffle Mushroom Risotto</span>
                <span>$18.99</span>
              </div>
              <div className="flex justify-between text-cream/60">
                <span>2× Burrata & Prosciutto</span>
                <span>$33.98</span>
              </div>
              <div className="flex justify-between text-cream/60">
                <span>Delivery Fee</span>
                <span>$1.99</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-chart-1 pt-2">
                <span className="font-heading font-bold text-cream">Total</span>
                <span className="font-heading font-bold text-cream">$58.96</span>
              </div>
            </div>
          </div>

          {/* Rate button */}
          <Link href="/">
            <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-card border border-chart-1 py-4 text-sm font-semibold text-cream/60 hover:text-cream hover:border-accent-deep/30 transition-colors">
              <Star size={18} />
              Rate Your Order
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
