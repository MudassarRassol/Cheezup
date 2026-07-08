"use client";

import { motion } from "framer-motion";
import { Tag, Clock, Copy } from "lucide-react";
import { deals } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { useToastStore } from "@/lib/store";

export default function DealsPage() {
  const { applyCoupon } = useCartStore();
  const { addToast } = useToastStore();

  const handleCopyCoupon = (code: string, discount: number) => {
    navigator.clipboard?.writeText(code);
    applyCoupon(code, discount);
    addToast(`Coupon ${code} copied and applied!`, "success");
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
            Today&apos;s Deals
          </motion.h1>
          <p className="text-white/80 max-w-xl mx-auto">
            Exclusive offers and discounts just for you!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4 px-4 py-2 bg-primary text-white text-lg font-bold rounded-full shadow-lg">
                  {deal.discount}% OFF
                </div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-2xl font-bold text-white">{deal.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{deal.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock size={14} />
                    <span>Limited time offer</span>
                  </div>
                </div>
                {deal.couponCode && (
                  <button
                    onClick={() => handleCopyCoupon(deal.couponCode!, deal.discount)}
                    className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary/10 text-primary font-semibold rounded-xl hover:bg-primary hover:text-white transition-all"
                  >
                    <Copy size={16} />
                    Copy Code: {deal.couponCode}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
