"use client";

import {
  Leaf,
  Package,
  CloudOff,
  IndianRupee,
  Award,
  User,
  ArrowDownRight,
  ShieldCheck,
  Calendar,
  Star,
  TrendingUp,
  Recycle,
  CircleDot,
} from "lucide-react";

export default function RelifeDashboard() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[#0f1111]">
            ReLife Dashboard
          </h1>
          <p className="text-sm text-gray-600">
            Your sustainability impact at a glance, Sahil
          </p>
        </div>
      </div>

      {/* ─── IMPACT DASHBOARD ─── */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-bold text-[#0f1111]">
            Impact Dashboard
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Products ReHomed */}
          <div className="relative overflow-hidden bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-green-50 to-transparent rounded-bl-full" />
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Recycle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-[#0f1111]">3</p>
            <p className="text-xs text-gray-500 mt-1">Products ReHomed</p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-green-600 font-medium">
              <TrendingUp className="w-3 h-3" />
              <span>+1 this month</span>
            </div>
          </div>

          {/* CO₂ Saved */}
          <div className="relative overflow-hidden bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-teal-50 to-transparent rounded-bl-full" />
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <CloudOff className="w-5 h-5 text-teal-600" />
            </div>
            <p className="text-3xl font-bold text-[#0f1111]">18<span className="text-lg">kg</span></p>
            <p className="text-xs text-gray-500 mt-1">CO₂ Saved</p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-teal-600 font-medium">
              <Leaf className="w-3 h-3" />
              <span>≈ 3 trees planted</span>
            </div>
          </div>

          {/* Money Saved */}
          <div className="relative overflow-hidden bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-amber-50 to-transparent rounded-bl-full" />
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <IndianRupee className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-[#0f1111]">₹3,400</p>
            <p className="text-xs text-gray-500 mt-1">Money Saved</p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-amber-600 font-medium">
              <ArrowDownRight className="w-3 h-3" />
              <span>vs buying new</span>
            </div>
          </div>

          {/* Green Credits */}
          <div className="relative overflow-hidden bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emerald-50 to-transparent rounded-bl-full" />
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-[#0f1111]">120</p>
            <p className="text-xs text-gray-500 mt-1">Green Credits</p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
              <Star className="w-3 h-3" />
              <span>Redeemable on orders</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCT PASSPORT ─── */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-bold text-[#0f1111]">
            Product Passport
          </h2>
        </div>

        {/* Product Header */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-[#232f3e] to-[#37475a] p-4 flex items-center gap-4">
            <img
              src="https://picsum.photos/seed/headphones/400/400"
              alt="Sony WH-1000XM5"
              className="w-14 h-14 object-contain rounded-lg bg-white p-1"
            />
            <div className="text-white">
              <p className="font-bold text-sm">
                Sony WH-1000XM5 Wireless Headphones
              </p>
              <p className="text-xs text-gray-300">
                Serial: SN-XM5-2024-00847 • Passport ID: #PP-9274
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="p-6">
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-green-400 via-emerald-400 to-green-600" />

              {/* Node 1: Original Purchase */}
              <div className="relative flex gap-4 pb-8">
                <div className="shrink-0 w-10 h-10 bg-green-100 border-2 border-green-400 rounded-full flex items-center justify-center z-10">
                  <Package className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 bg-green-50 border border-green-200 rounded-xl p-4 mt-0.5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-sm text-[#0f1111]">
                      Owner #1 — Original Purchase
                    </p>
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                      New Condition
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Nov 15, 2024
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      Verified Buyer
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500" />
                      Condition: 100/100
                    </span>
                  </div>
                </div>
              </div>

              {/* Node 2: ReLife Transfer */}
              <div className="relative flex gap-4 pb-8">
                <div className="shrink-0 w-10 h-10 bg-emerald-100 border-2 border-emerald-400 rounded-full flex items-center justify-center z-10">
                  <Recycle className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1 bg-emerald-50 border border-emerald-200 rounded-xl p-4 mt-0.5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-sm text-[#0f1111]">
                      ReLife Transfer — AI Verified
                    </p>
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                      Grade A
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Dec 16, 2024
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      Condition Score: 95
                    </span>
                    <span className="flex items-center gap-1">
                      <CloudOff className="w-3 h-3 text-teal-600" />
                      18kg CO₂ Saved
                    </span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-emerald-200 text-xs text-emerald-700">
                    Warehouse skipped • Direct Amazon Pickup transfer
                  </div>
                </div>
              </div>

              {/* Node 3: Current Owner */}
              <div className="relative flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 border-2 border-green-500 rounded-full flex items-center justify-center z-10 shadow-md">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-300 rounded-xl p-4 mt-0.5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-sm text-[#0f1111]">
                      Owner #2 — Sahil (You)
                    </p>
                    <span className="text-[10px] bg-green-600 text-white px-2 py-0.5 rounded-full font-medium">
                      Current Owner
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Dec 16, 2024 — Present
                    </span>
                    <span className="flex items-center gap-1">
                      <CircleDot className="w-3 h-3 text-green-500" />
                      Active
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3 h-3 text-amber-500" />
                      +25 Credits Earned
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
