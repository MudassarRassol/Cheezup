"use client";

import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useFavoritesStore } from "@/lib/store";
import { menuItems } from "@/lib/data";
import { MenuCard } from "@/components/menu-card";

export default function FavoritesPage() {
  const { favorites } = useFavoritesStore();
  const favoriteItems = menuItems.filter((item) => favorites.includes(item.id));

  if (favoriteItems.length === 0) {
    return (
      <div className="pt-20 min-h-screen bg-muted flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-8">
          <div className="text-8xl mb-6">❤️</div>
          <h2 className="text-2xl font-bold text-secondary mb-2">No favorites yet</h2>
          <p className="text-gray-600 mb-6">Start adding items you love!</p>
          <Link href="/menu" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white font-semibold rounded-full">
            Browse Menu <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-muted">
      <div className="bg-gradient-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white">Your Favorites</h1>
          <p className="text-white/80 mt-1">{favoriteItems.length} items saved</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteItems.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
