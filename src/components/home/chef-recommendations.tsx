"use client";

import { motion } from "framer-motion";
import { ChefHat } from "lucide-react";
import { MenuCard } from "@/components/menu-card";
import { menuItems } from "@/lib/data";

export function ChefRecommendations() {
  const chefPicks = menuItems.filter((item) => item.isChefRecommended).slice(0, 4);

  return (
    <section className="py-20 bg-gradient-to-br from-secondary to-secondary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 text-accent text-sm font-semibold rounded-full mb-4">
            <ChefHat size={14} /> Curated Selection
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Chef&apos;s <span className="text-gradient">Recommendations</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Hand-picked by our master chef for an extraordinary dining experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {chefPicks.map((item, index) => (
            <div key={item.id} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all">
              <div className="relative h-48 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute top-3 left-3 px-2 py-1 bg-accent text-secondary text-[10px] font-bold rounded-full flex items-center gap-1">
                  <ChefHat size={10} /> CHEF'S PICK
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white mb-1">{item.name}</h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">{item.description}</p>
                <span className="text-lg font-bold text-primary">Rs. {item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
