"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingCart, Eye, Flame, Leaf } from "lucide-react";
import { useCartStore, useFavoritesStore } from "@/lib/store";
import { useToastStore } from "@/lib/store";
import { useState } from "react";

interface MenuItemProps {
  item: {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    isVegetarian?: boolean;
    isSpicy?: boolean;
    isBestSeller?: boolean;
    isChefRecommended?: boolean;
  };
  index?: number;
}

export function MenuCard({ item, index = 0 }: MenuItemProps) {
  const { addItem } = useCartStore();
  const { favorites, toggleFavorite } = useFavoritesStore();
  const { addToast } = useToastStore();
  const [isHovered, setIsHovered] = useState(false);
  const isFavorite = favorites.includes(item.id);

  const handleAddToCart = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    addToast(`${item.name} added to cart!`, "success");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {item.isBestSeller && (
            <span className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded-full">
              BESTSELLER
            </span>
          )}
          {item.isChefRecommended && (
            <span className="px-2 py-1 bg-accent text-secondary text-[10px] font-bold rounded-full">
              CHEF'S PICK
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleFavorite(item.id)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isFavorite
                ? "bg-red-500 text-white"
                : "bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white"
            }`}
          >
            <Heart size={14} fill={isFavorite ? "currentColor" : "none"} />
          </motion.button>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
            className="w-8 h-8 rounded-full bg-white/90 text-gray-600 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
          >
            <Eye size={14} />
          </motion.button>
        </div>

        {/* Tags */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {item.isVegetarian && (
            <span className="flex items-center gap-1 px-2 py-1 bg-green-500 text-white text-[10px] font-medium rounded-full">
              <Leaf size={10} /> Veg
            </span>
          )}
          {item.isSpicy && (
            <span className="flex items-center gap-1 px-2 py-1 bg-red-500 text-white text-[10px] font-medium rounded-full">
              <Flame size={10} /> Spicy
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-secondary mb-1 group-hover:text-primary transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 leading-relaxed">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">
            Rs. {item.price}
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary-dark transition-colors shadow-md shadow-primary/20"
          >
            <ShoppingCart size={14} />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
