"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, Tag, ShoppingBag, Users, Star,
  Image, Ticket, BarChart3, Settings, LogOut, Menu, X
} from "lucide-react";
import { menuItems, categories, deals, reviews, stats } from "@/lib/data";

const sidebarItems = [
  { icon: <LayoutDashboard size={20} />, label: "Dashboard", id: "dashboard" },
  { icon: <Package size={20} />, label: "Menu Items", id: "menu" },
  { icon: <Tag size={20} />, label: "Categories", id: "categories" },
  { icon: <ShoppingBag size={20} />, label: "Orders", id: "orders" },
  { icon: <Ticket size={20} />, label: "Deals & Coupons", id: "deals" },
  { icon: <Users size={20} />, label: "Customers", id: "customers" },
  { icon: <Star size={20} />, label: "Reviews", id: "reviews" },
  { icon: <Image size={20} />, label: "Gallery", id: "gallery" },
  { icon: <BarChart3 size={20} />, label: "Analytics", id: "analytics" },
  { icon: <Settings size={20} />, label: "Settings", id: "settings" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === "admin" && loginData.password === "admin123") {
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">C</span>
            </div>
            <h2 className="text-2xl font-bold text-secondary">Admin Login</h2>
            <p className="text-gray-500 text-sm mt-1">Cheezup Bite Tasty Dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-primary text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              Sign In
            </button>
            <p className="text-xs text-gray-400 text-center">Demo: admin / admin123</p>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-secondary transform transition-transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">C</span>
            </div>
            <div>
              <h3 className="text-white font-bold">Cheezup</h3>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </div>
          </div>
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? "bg-primary text-white"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-white/5 transition-all"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h2 className="text-lg font-bold text-secondary capitalize">{activeTab}</h2>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
              A
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Orders", value: "1,234", change: "+12%", color: "bg-blue-50 text-blue-600" },
                  { label: "Revenue", value: "Rs.450K", change: "+8%", color: "bg-green-50 text-green-600" },
                  { label: "Customers", value: "5,678", change: "+15%", color: "bg-purple-50 text-purple-600" },
                  { label: "Menu Items", value: menuItems.length.toString(), change: "+3", color: "bg-orange-50 text-orange-600" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5">
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-secondary mt-1">{stat.value}</p>
                    <span className={`inline-block mt-2 text-xs font-medium px-2 py-1 rounded-full ${stat.color}`}>
                      {stat.change}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-secondary mb-4">Recent Orders</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-500 border-b">
                        <th className="pb-3 font-medium">Order #</th>
                        <th className="pb-3 font-medium">Customer</th>
                        <th className="pb-3 font-medium">Items</th>
                        <th className="pb-3 font-medium">Total</th>
                        <th className="pb-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: "CZ123456", customer: "Ahmed Khan", items: 3, total: "Rs.1,497", status: "Delivered" },
                        { id: "CZ123457", customer: "Sara Ali", items: 2, total: "Rs.898", status: "Preparing" },
                        { id: "CZ123458", customer: "Usman Malik", items: 5, total: "Rs.2,195", status: "On the way" },
                        { id: "CZ123459", customer: "Fatima Noor", items: 1, total: "Rs.599", status: "Confirmed" },
                      ].map((order) => (
                        <tr key={order.id} className="border-b last:border-0">
                          <td className="py-3 font-medium text-secondary">{order.id}</td>
                          <td className="py-3 text-gray-600">{order.customer}</td>
                          <td className="py-3 text-gray-600">{order.items} items</td>
                          <td className="py-3 font-medium text-secondary">{order.total}</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              order.status === "Delivered" ? "bg-green-100 text-green-700" :
                              order.status === "Preparing" ? "bg-yellow-100 text-yellow-700" :
                              order.status === "On the way" ? "bg-blue-100 text-blue-700" :
                              "bg-gray-100 text-gray-700"
                            }`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "menu" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-secondary">Menu Items ({menuItems.length})</h3>
                <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-xl">Add Item</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 border-b">
                      <th className="pb-3 font-medium">Item</th>
                      <th className="pb-3 font-medium">Category</th>
                      <th className="pb-3 font-medium">Price</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.slice(0, 10).map((item) => (
                      <tr key={item.id} className="border-b last:border-0">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                            <span className="font-medium text-secondary">{item.name}</span>
                          </div>
                        </td>
                        <td className="py-3 text-gray-600">{categories.find(c => c.id === item.categoryId)?.name}</td>
                        <td className="py-3 font-medium">Rs. {item.price}</td>
                        <td className="py-3">
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Active</span>
                        </td>
                        <td className="py-3">
                          <button className="text-primary text-xs font-medium hover:underline">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "deals" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-secondary">Active Deals ({deals.length})</h3>
                <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-xl">Add Deal</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {deals.map((deal) => (
                  <div key={deal.id} className="p-4 border border-gray-100 rounded-xl">
                    <img src={deal.image} alt={deal.title} className="w-full h-32 object-cover rounded-lg mb-3" />
                    <h4 className="font-semibold text-secondary">{deal.title}</h4>
                    <p className="text-sm text-gray-500">{deal.discount}% OFF</p>
                    {deal.couponCode && <p className="text-xs text-primary mt-1">Code: {deal.couponCode}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-secondary mb-6">Customer Reviews</h3>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="p-4 border border-gray-100 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-secondary">{review.customerName}</h4>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < review.rating ? "text-accent" : "text-gray-300"}>★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab !== "dashboard" && activeTab !== "menu" && activeTab !== "deals" && activeTab !== "reviews" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <div className="text-6xl mb-4">🚧</div>
              <h3 className="text-xl font-bold text-secondary mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
              <p className="text-gray-500">This section is under development</p>
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
}
