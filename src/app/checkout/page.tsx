"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, User, CreditCard, Banknote, CheckCircle } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useToastStore } from "@/lib/store";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, getTotal, clearCart, couponDiscount } = useCartStore();
  const { addToast } = useToastStore();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "Lahore",
    paymentMethod: "cod",
    notes: "",
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 999 ? 0 : 99;
  const total = subtotal + deliveryFee - couponDiscount;
  const orderNumber = `CZ${Date.now().toString().slice(-6)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    addToast("Order placed successfully!", "success");
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="pt-20 min-h-screen bg-muted flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="text-green-500" size={48} />
          </motion.div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Order Placed! 🎉</h2>
          <p className="text-gray-600 mb-2">Order #{orderNumber}</p>
          <p className="text-gray-500 text-sm mb-6">
            Your order has been confirmed and will be delivered in 30-45 minutes.
            You can track your order status.
          </p>
          <div className="space-y-3">
            <Link
              href={`/tracking?order=${orderNumber}`}
              className="block w-full px-6 py-3 bg-gradient-primary text-white font-semibold rounded-xl"
            >
              Track Order
            </Link>
            <Link
              href="/menu"
              className="block w-full px-6 py-3 border border-gray-200 text-secondary font-medium rounded-xl"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen bg-muted flex items-center justify-center">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-secondary mb-2">No items to checkout</h2>
          <Link href="/menu" className="text-primary font-medium">Browse Menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-muted">
      <div className="bg-gradient-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white">Checkout</h1>
          <p className="text-white/80 mt-1">Complete your order</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-gray-100 p-6"
              >
                <h3 className="text-lg font-bold text-secondary mb-4 flex items-center gap-2">
                  <MapPin size={20} className="text-primary" /> Delivery Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none"
                        placeholder="+92 300 1234567"
                        required
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none resize-none"
                      rows={3}
                      placeholder="House #, Street #, Area, Landmark"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Order Notes (Optional)</label>
                    <input
                      type="text"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none"
                      placeholder="Any special instructions..."
                    />
                  </div>
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 p-6"
              >
                <h3 className="text-lg font-bold text-secondary mb-4 flex items-center gap-2">
                  <CreditCard size={20} className="text-primary" /> Payment Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-gray-200"}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={formData.paymentMethod === "cod"}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="accent-primary"
                    />
                    <Banknote size={20} className="text-primary" />
                    <div>
                      <p className="font-medium text-secondary">Cash on Delivery</p>
                      <p className="text-xs text-gray-500">Pay when you receive</p>
                    </div>
                  </label>
                  <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === "online" ? "border-primary bg-primary/5" : "border-gray-200"}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={formData.paymentMethod === "online"}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="accent-primary"
                    />
                    <CreditCard size={20} className="text-primary" />
                    <div>
                      <p className="font-medium text-secondary">Online Payment</p>
                      <p className="text-xs text-gray-500">Card / JazzCash / EasyPaisa</p>
                    </div>
                  </label>
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 h-fit sticky top-24"
            >
              <h3 className="text-lg font-bold text-secondary mb-4">Order Summary</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x{item.quantity}</span>
                    <span className="font-medium">Rs. {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t mt-4 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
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
                <div className="border-t pt-2 flex justify-between font-bold text-secondary text-base">
                  <span>Total</span>
                  <span className="text-primary">Rs. {total.toFixed(0)}</span>
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-primary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                Place Order (Rs. {total.toFixed(0)})
              </button>
              <p className="mt-3 text-xs text-gray-500 text-center">
                By placing this order, you agree to our terms & conditions
              </p>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
