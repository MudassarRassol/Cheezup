"use client";

import { motion } from "framer-motion";
import { Clock, Tag } from "lucide-react";
import { deals } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { useToastStore } from "@/lib/store";

export function TodaysDeals() {
  const { applyCoupon } = useCartStore();
  const { addToast } = useToastStore();

  const handleApplyCoupon = (code: string, discount: number) => {
    applyCoupon(code, discount);
    addToast(`Coupon ${code} applied! ${discount}% off`, "success");
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent-dark text-sm font-semibold rounded-full mb-4">
            <Tag size={14} className="inline mr-1" /> Limited Time
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Today&apos;s <span className="text-gradient">Hot Deals</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Grab these exclusive deals before they expire!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-primary/10 transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-primary text-white text-sm font-bold rounded-full">
                  {deal.discount}% OFF
                </div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">{deal.title}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-gray-600 text-sm mb-4">{deal.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock size={14} />
                    <span>Limited time</span>
                  </div>
                  {deal.couponCode && (
                    <button
                      onClick={() => handleApplyCoupon(deal.couponCode!, deal.discount)}
                      className="px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-full hover:bg-primary hover:text-white transition-all"
                    >
                      Use Code: {deal.couponCode}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
