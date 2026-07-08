"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HeroSection } from "@/components/home/hero";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { BestSellers } from "@/components/home/best-sellers";
import { TodaysDeals } from "@/components/home/todays-deals";
import { ChefRecommendations } from "@/components/home/chef-recommendations";
import { CustomerReviews } from "@/components/home/customer-reviews";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { DeliveryInfo } from "@/components/home/delivery-info";
import { RestaurantStats } from "@/components/home/restaurant-stats";
import { GallerySection } from "@/components/home/gallery-section";
import { ContactSection } from "@/components/home/contact-section";

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <FeaturedCategories />
      <BestSellers />
      <TodaysDeals />
      <ChefRecommendations />
      <WhyChooseUs />
      <RestaurantStats />
      <DeliveryInfo />
      <CustomerReviews />
      <GallerySection />
      <ContactSection />
    </div>
  );
}
