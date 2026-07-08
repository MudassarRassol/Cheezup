"use client";

import { motion } from "framer-motion";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop", alt: "Pizza", category: "Food" },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop", alt: "Burger", category: "Food" },
  { src: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&h=400&fit=crop", alt: "Broast", category: "Food" },
  { src: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop", alt: "Fries", category: "Food" },
  { src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop", alt: "Pizza", category: "Food" },
  { src: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&h=400&fit=crop", alt: "Wings", category: "Food" },
  { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop", alt: "Kitchen", category: "Restaurant" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop", alt: "Interior", category: "Restaurant" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop", alt: "Dining", category: "Restaurant" },
  { src: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&h=400&fit=crop", alt: "Margherita", category: "Food" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop", alt: "BBQ", category: "Food" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop", alt: "Seafood", category: "Food" },
];

export default function GalleryPage() {
  return (
    <div className="pt-20 min-h-screen bg-muted">
      <div className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Our Gallery
          </motion.h1>
          <p className="text-white/80 max-w-xl mx-auto">
            A visual journey through our food and restaurant
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                <div className="p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-2 py-1 bg-primary text-white text-xs rounded-full">{img.category}</span>
                  <p className="text-white font-medium mt-2">{img.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
