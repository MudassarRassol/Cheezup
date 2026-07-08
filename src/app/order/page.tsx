"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Trash2, Plus, Minus, Tag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { useToastStore } from "@/lib/store";

export default function OrderPage() {
  const { items, updateQuantity, removeItem, getTotal, couponCode, couponDiscount, applyCoupon, removeCoupon } = useCartStore();
  const { addToast } = useToastStore();
  const [couponInput, setCouponInput] = useState("");

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 999 ? 0 : 99;
  const total = subtotal + deliveryFee - couponDiscount;

  const handleApplyCoupon = () => {
    const validCoupons: Record<string, number> = {
      FAMILY25: subtotal * 0.25,
      LUNCH30: subtotal * 0.3,
      BOGO50: subtotal * 0.5,
      BROAST20: subtotal * 0.2,
      STUDENT20: subtotal * 0.2,
      WEEKEND15: subtotal * 0.15,
      CHEEZUP10: subtotal * 0.1,
    };

    if (couponInput.toUpperCase() in validCoupons) {
      const discount = validCoupons[couponInput.toUpperCase()];
      applyCoupon(couponInput.toUpperCase(), discount);
      addToast(`Coupon applied! You saved Rs.${discount.toFixed(0)}`, "success");
    } else {
      addToast("Invalid coupon code", "error");
    }
    setCouponInput("");
  };

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen bg-muted flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8"
        >
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add some delicious items to get started!</p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white font-semibold rounded-full hover:shadow-lg transition-all"
          >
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
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-white"
          >
            Your Order
          </motion.h1>
          <p className="text-white/80 mt-2">{items.length} items in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-secondary truncate">{item.name}</h3>
                  <p className="text-primary font-bold mt-1">Rs. {item.price}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-semibold text-secondary w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                  <span className="font-bold text-secondary">Rs. {item.price * item.quantity}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 h-fit sticky top-24"
          >
            <h3 className="text-xl font-bold text-secondary mb-6">Order Summary</h3>

            {/* Coupon */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Tag size={14} className="inline mr-1" /> Coupon Code
              </label>
              {couponCode ? (
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl border border-green-200">
                  <span className="text-green-700 font-medium">{couponCode}</span>
                  <button onClick={removeCoupon} className="text-red-500 text-sm">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary outline-none text-sm"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="px-4 py-2.5 bg-primary text-white text-sm font-medium rounded-xl hover:bg-primary-dark transition-colors"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? "text-green-600" : ""}>
                  {deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`}
                </span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-Rs. {couponDiscount.toFixed(0)}</span>
                </div>
              )}
              <div className="border-t pt-3 flex justify-between font-bold text-secondary text-base">
                <span>Total</span>
                <span className="text-primary">Rs. {total.toFixed(0)}</span>
              </div>
            </div>

            {subtotal < 999 && (
              <p className="mt-3 text-xs text-gray-500">
                Add Rs.{(999 - subtotal).toFixed(0)} more for free delivery!
              </p>
            )}

            <Link
              href="/checkout"
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-primary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              Proceed to Checkout <ArrowRight size={18} />
            </Link>

            <Link
              href="/menu"
              className="mt-3 w-full flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 text-secondary font-medium rounded-xl hover:border-primary hover:text-primary transition-all"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
