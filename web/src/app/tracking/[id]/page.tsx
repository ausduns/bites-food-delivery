"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronLeft,
  CheckCircle2,
  Circle,
  Clock,
  Bike,
  MapPin,
  Phone,
  MessageCircle,
  Star,
} from "lucide-react";

const steps = [
  { key: "confirmed" as const, label: "Order Confirmed", time: "12:05 PM", done: true },
  { key: "preparing" as const, label: "Preparing", time: "12:10 PM", done: true },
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
  const [showMap] = useState(true);

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <Link href="/">
          <ChevronLeft size={24} className="text-cream" />
        </Link>
        <div>
          <h1 className="font-heading text-lg font-bold text-cream">
            Track Order
          </h1>
          <p className="text-xs text-cream/50">ORD-8291</p>
        </div>
      </div>

      {/* Map placeholder */}
      {showMap && (
        <div className="mx-4 mb-5 overflow-hidden rounded-2xl bg-card">
          {/* Simulated map */}
          <div className="relative h-48 w-full bg-chart-1">
            {/* Road lines */}
            <div className="absolute left-1/4 top-0 h-full w-px bg-cream/10" />
            <div className="absolute left-1/2 top-0 h-full w-px bg-cream/10" />
            <div className="absolute left-3/4 top-0 h-full w-px bg-cream/10" />
            <div className="absolute left-0 top-1/3 h-px w-full bg-cream/10" />
            <div className="absolute left-0 top-2/3 h-px w-full bg-cream/10" />

            {/* Restaurant marker */}
            <div className="absolute bottom-8 left-8 flex flex-col items-center">
              <div className="rounded-full bg-accent p-1.5 shadow-lg shadow-accent/30">
                <MapPin size={16} className="text-white fill-white" />
              </div>
              <span className="mt-0.5 text-[10px] font-medium text-cream/60">
                Truffle & Thyme
              </span>
            </div>

            {/* Delivery marker (moving) */}
            <motion.div
              className="absolute right-10 top-14 flex flex-col items-center"
              animate={{ x: [-4, 4, -4], y: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="rounded-full bg-chart-2 p-1.5 shadow-lg shadow-chart-2/30">
                <Bike size={16} className="text-white" />
              </div>
              <span className="mt-0.5 text-[10px] font-medium text-cream/60">
                Marcus
              </span>
            </motion.div>

            {/* Dashed route line */}
            <svg className="absolute inset-0 h-full w-full">
              <line
                x1="65%"
                y1="55%"
                x2="20%"
                y2="80%"
                stroke="#fd8b4e"
                strokeWidth="2"
                strokeDasharray="8,4"
                opacity="0.6"
              />
            </svg>

            {/* Home marker */}
            <div className="absolute right-4 bottom-4 flex flex-col items-center">
              <div className="rounded-full bg-cream/20 p-1.5">
                <MapPin size={16} className="text-cream/60" />
              </div>
              <span className="mt-0.5 text-[10px] font-medium text-cream/60">
                You
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Delivery person card */}
      <div className="mx-4 mb-5 flex items-center gap-3 rounded-2xl bg-card p-3">
        <div
          className="h-12 w-12 rounded-full bg-cover bg-center"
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

      {/* Delivery estimate */}
      <div className="mx-4 mb-5 flex items-center gap-3 rounded-2xl bg-accent-deep/10 border border-accent-deep/20 px-4 py-3">
        <Clock size={20} className="text-accent-deep" />
        <div>
          <p className="text-sm font-semibold text-cream">
            Arriving in 8-12 min
          </p>
          <p className="text-xs text-cream/50">Estimated by 12:45 PM</p>
        </div>
      </div>

      {/* Order status timeline */}
      <div className="mx-4">
        <h2 className="mb-4 font-heading text-sm font-semibold text-cream/50 uppercase tracking-wider">
          Order Status
        </h2>
        <div className="relative">
          {steps.map((step, i) => (
            <div key={step.key} className="relative flex gap-4 pb-8 last:pb-0">
              {/* Timeline line */}
              {i < steps.length - 1 && (
                <div className="absolute left-[11px] top-6 h-full w-px">
                  <div
                    className={`h-full w-px ${
                      step.done ? "bg-accent-deep" : "bg-chart-1"
                    }`}
                  />
                </div>
              )}

              {/* Icon */}
              <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center">
                {step.done ? (
                  <CheckCircle2
                    size={22}
                    className="text-accent-deep fill-accent-deep/20"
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

              {/* Content */}
              <div>
                <p
                  className={`text-sm font-semibold ${
                    step.done || step.current
                      ? "text-cream"
                      : "text-cream/30"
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

      {/* Order summary */}
      <div className="mx-4 mt-5 mb-8 rounded-2xl bg-card p-4">
        <h3 className="mb-3 font-heading text-sm font-semibold text-cream">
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
          <div className="mt-2 flex justify-between border-t border-chart-1 pt-2 font-heading font-bold text-cream">
            <span>Total</span>
            <span>$54.96</span>
          </div>
        </div>
      </div>

      {/* Rate order */}
      <div className="mx-4 mb-24">
        <Link href="/">
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-card border border-chart-1 py-4 font-heading text-sm font-semibold text-cream/60 hover:text-cream hover:border-accent-deep/40 transition-colors"
          >
            <Star size={18} />
            Rate Your Order
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
