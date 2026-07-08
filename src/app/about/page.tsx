"use client";

import { motion } from "framer-motion";
import { Heart, Award, Users, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-secondary to-secondary-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            About <span className="text-gradient">Cheezup Bite Tasty</span>
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A decade of serving happiness, one bite at a time
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
              Our Story
            </span>
            <h2 className="text-3xl font-bold text-secondary mb-6">
              Passion for Food, <span className="text-gradient">Commitment to Quality</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2014, Cheezup Bite Tasty started as a small kitchen with a big dream - 
              to bring premium fast food to everyone at affordable prices. What began as a 
              family-run establishment has grown into one of Lahore&apos;s most beloved food destinations.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Every dish we serve is crafted with the finest ingredients, prepared by our 
              team of expert chefs who bring years of culinary expertise to your plate. 
              From our signature broast to our wood-fired pizzas, quality is never compromised.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we serve over 50,000 happy customers monthly, delivering happiness 
              right to their doorsteps with our fast and reliable delivery service.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop"
              alt="Our Kitchen"
              className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-2xl shadow-lg">
              <p className="text-3xl font-bold">10+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-bold text-secondary mb-4">Our Core Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Heart className="text-primary" size={28} />, title: "Passion", desc: "We love what we do and it shows in every dish" },
              { icon: <Award className="text-primary" size={28} />, title: "Quality", desc: "Only the finest ingredients make it to your plate" },
              { icon: <Users className="text-primary" size={28} />, title: "Community", desc: "We're more than a restaurant, we're family" },
              { icon: <Target className="text-primary" size={28} />, title: "Innovation", desc: "Constantly evolving our menu and experience" },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white rounded-2xl border border-gray-100 text-center hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-secondary mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-bold text-secondary mb-4">Meet Our Team</h2>
            <p className="text-gray-600">The talented people behind your favorite meals</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Chef Ahmad", role: "Head Chef", img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&h=300&fit=crop" },
              { name: "Chef Sara", role: "Pizza Master", img: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=300&h=300&fit=crop" },
              { name: "Chef Bilal", role: "Grill Expert", img: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=300&h=300&fit=crop" },
              { name: "Chef Ayesha", role: "Dessert Artist", img: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=300&h=300&fit=crop" },
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-primary transition-colors">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <h3 className="font-semibold text-secondary">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
