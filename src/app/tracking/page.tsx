"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, ChefHat, Truck, CheckCircle, Clock } from "lucide-react";

const orderStatuses = [
  { key: "confirmed", label: "Order Confirmed", icon: <CheckCircle size={20} />, time: "11:30 AM" },
  { key: "preparing", label: "Preparing", icon: <ChefHat size={20} />, time: "11:35 AM" },
  { key: "ready", label: "Ready for Pickup", icon: <Package size={20} />, time: "11:55 AM" },
  { key: "ontheway", label: "On the Way", icon: <Truck size={20} />, time: "12:00 PM" },
  { key: "delivered", label: "Delivered", icon: <CheckCircle size={20} />, time: "12:20 PM" },
];

export default function TrackingPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [tracking, setTracking] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(2);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderNumber) {
      setTracking(true);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-muted">
      <div className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Track Your Order
          </motion.h1>
          <p className="text-white/80 max-w-xl mx-auto">
            Enter your order number to see real-time status
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <form onSubmit={handleTrack} className="mb-12">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="Enter order number (e.g., CZ123456)"
                className="w-full pl-11 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-lg"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-lg transition-all"
            >
              Track
            </button>
          </div>
        </form>

        {/* Tracking Result */}
        {tracking && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-gray-100 p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-secondary">Order #{orderNumber}</h3>
                <p className="text-gray-500 text-sm">Estimated delivery: 25-30 mins</p>
              </div>
              <div className="px-4 py-2 bg-primary/10 text-primary font-medium rounded-full text-sm">
                In Progress
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative mb-12">
              <div className="h-2 bg-gray-100 rounded-full">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStatus / (orderStatuses.length - 1)) * 100}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-primary rounded-full"
                />
              </div>
            </div>

            {/* Status Steps */}
            <div className="space-y-6">
              {orderStatuses.map((status, index) => (
                <motion.div
                  key={status.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex items-center gap-4"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      index <= currentStatus
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {status.icon}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${index <= currentStatus ? "text-secondary" : "text-gray-400"}`}>
                      {status.label}
                    </p>
                    {index <= currentStatus && (
                      <p className="text-sm text-gray-500">{status.time}</p>
                    )}
                  </div>
                  {index <= currentStatus && (
                    <CheckCircle className="text-green-500" size={18} />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Delivery Info */}
            <div className="mt-8 p-4 bg-muted rounded-xl">
              <div className="flex items-center gap-3">
                <Truck className="text-primary" size={20} />
                <div>
                  <p className="font-medium text-secondary">Your delivery rider is on the way!</p>
                  <p className="text-sm text-gray-500">Contact: +92 300 9876543</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {!tracking && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-secondary mb-2">Track your order</h3>
            <p className="text-gray-500">Enter your order number above to see the status</p>
          </div>
        )}
      </div>
    </div>
  );
}
