"use client";

import { motion } from "framer-motion";
import { Truck, Clock, MapPin, Shield } from "lucide-react";

export function DeliveryInfo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
              Fast Delivery
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
              Hot & Fresh, <span className="text-gradient">Delivered Fast</span>
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our dedicated delivery team ensures your food arrives hot, fresh, and on time. 
              Track your order in real-time from kitchen to doorstep.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted rounded-xl">
                <Truck className="text-primary mb-2" size={24} />
                <h4 className="font-semibold text-secondary text-sm">Free Delivery</h4>
                <p className="text-xs text-gray-500">On orders above Rs.999</p>
              </div>
              <div className="p-4 bg-muted rounded-xl">
                <Clock className="text-primary mb-2" size={24} />
                <h4 className="font-semibold text-secondary text-sm">30 Min Delivery</h4>
                <p className="text-xs text-gray-500">Or it&apos;s free!</p>
              </div>
              <div className="p-4 bg-muted rounded-xl">
                <MapPin className="text-primary mb-2" size={24} />
                <h4 className="font-semibold text-secondary text-sm">Live Tracking</h4>
                <p className="text-xs text-gray-500">Track in real-time</p>
              </div>
              <div className="p-4 bg-muted rounded-xl">
                <Shield className="text-primary mb-2" size={24} />
                <h4 className="font-semibold text-secondary text-sm">Safe Packaging</h4>
                <p className="text-xs text-gray-500">Tamper-proof sealed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1619346960112-9c9784b22bf5?w=600&h=500&fit=crop"
                alt="Delivery"
                className="w-full h-[400px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Truck className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-secondary">Delivery in progress</p>
                    <p className="text-sm text-gray-500">Estimated: 25-30 mins</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
