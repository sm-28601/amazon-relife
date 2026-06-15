"use client";

import { useState, useEffect } from "react";
import {
  Zap,
  X,
  Star,
  Shield,
  MapPin,
  Leaf,
  CheckCircle,
  Package,
  Truck,
  ArrowRight,
  Clock,
  Award,
  Navigation,
  Bell,
} from "lucide-react";

type BuyerStep = "browsing" | "listing" | "reserved";

export default function BuyerRelifeFlow() {
  const [step, setStep] = useState<BuyerStep>("browsing");
  const [showNotification, setShowNotification] = useState(false);
  const [notificationDismissed, setNotificationDismissed] = useState(false);

  // Show notification after a short delay to simulate real-time push
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleNotificationClick = () => {
    setShowNotification(false);
    setStep("listing");
  };

  const handleDismiss = () => {
    setShowNotification(false);
    setNotificationDismissed(true);
  };

  const handleReserve = () => {
    setStep("reserved");
  };

  // ─── NOTIFICATION TOAST ───
  const NotificationToast = () => {
    if (!showNotification) return null;

    return (
      <div className="fixed top-4 right-4 z-50 animate-slide-in-right max-w-sm w-full">
        <div
          onClick={handleNotificationClick}
          className="bg-white rounded-xl shadow-2xl border border-green-200 overflow-hidden cursor-pointer hover:shadow-3xl transition-all hover:scale-[1.02] group"
        >
          {/* Top accent bar */}
          <div className="h-1 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500" />

          <div className="p-4">
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-green-700 uppercase tracking-wide">
                    ReLife Deal
                  </p>
                  <p className="text-[10px] text-gray-400">Just now</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDismiss();
                }}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Body */}
            <div className="flex items-center gap-3">
              <img
                src="https://picsum.photos/seed/headphones/400/400"
                alt="Sony Headphones"
                className="w-14 h-14 object-contain rounded-lg border border-gray-100"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#0f1111] leading-tight">
                  ⚡ A Like-New Sony Headphone is available 4km away
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  <span className="text-green-600 font-bold">20% cheaper</span> • Grade A • Reserve Now
                </p>
              </div>
            </div>

            {/* CTA hint */}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[10px] text-gray-400 flex items-center gap-1">
                <Bell className="w-3 h-3" /> Amazon ReLife • Personalized for you
              </span>
              <span className="text-xs text-[#007185] font-medium group-hover:underline flex items-center gap-1">
                View Deal <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ─── BROWSING STATE (Buyer's home feed) ───
  if (step === "browsing") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <NotificationToast />

        {/* Greeting */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0f1111]">
            Hello, Sahil
          </h1>
          <p className="text-sm text-gray-600">
            Welcome back. Here are your personalized recommendations.
          </p>
        </div>

        {/* Notification dismissed banner */}
        {notificationDismissed && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 flex items-center justify-between">
            <p className="text-sm text-green-700 flex items-center gap-2">
              <Bell className="w-4 h-4" />
              You dismissed a ReLife notification. You can find ReLife Deals in the menu above.
            </p>
            <button
              onClick={() => {
                setNotificationDismissed(false);
                setStep("listing");
              }}
              className="text-xs text-[#007185] font-medium hover:underline"
            >
              View Deal Anyway →
            </button>
          </div>
        )}

        {/* Fake product grid to simulate browsing */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "USB-C Hub Adapter", price: "$34.99", img: "https://picsum.photos/seed/hub/200/200" },
            { title: "Wireless Mouse", price: "$24.99", img: "https://picsum.photos/seed/mouse/200/200" },
            { title: "Desk Lamp LED", price: "$42.00", img: "https://picsum.photos/seed/lamp/200/200" },
            { title: "Laptop Stand", price: "$55.99", img: "https://picsum.photos/seed/stand/200/200" },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-lg border border-gray-200 p-3">
              <img src={item.img} alt={item.title} className="w-full h-32 object-contain rounded mb-2" />
              <p className="text-xs text-[#0f1111] line-clamp-2">{item.title}</p>
              <p className="text-sm font-bold mt-1">{item.price}</p>
            </div>
          ))}
        </div>

        {/* Hint */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            💡 A ReLife notification will appear in the top-right corner...
          </p>
        </div>
      </div>
    );
  }

  // ─── LISTING VIEW ───
  if (step === "listing") {
    const originalPrice = 348.0;
    const relifePrice = 278.4;
    const discount = Math.round(((originalPrice - relifePrice) / originalPrice) * 100);

    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* ReLife Banner */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl p-4 mb-6 flex items-center gap-3">
          <Leaf className="w-6 h-6 shrink-0" />
          <div>
            <p className="font-bold text-sm">Amazon ReLife Listing</p>
            <p className="text-xs text-green-100">
              AI-verified pre-owned item • Direct transfer • Warehouse skipped
            </p>
          </div>
          <span className="ml-auto text-xs bg-white/20 px-2 py-1 rounded-full font-medium">
            Matched for you
          </span>
        </div>

        {/* Product Card */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="p-8 flex items-center justify-center bg-gray-50 border-b md:border-b-0 md:border-r border-gray-100">
              <img
                src="https://picsum.photos/seed/headphones/400/400"
                alt="Sony WH-1000XM5"
                className="max-h-64 object-contain rounded-lg"
              />
            </div>

            {/* Details */}
            <div className="p-6">
              <h2 className="text-lg font-bold text-[#0f1111] mb-2">
                Sony WH-1000XM5 Wireless Noise Cancelling Headphones
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#ffa41c] text-[#ffa41c]" />
                ))}
                <span className="text-xs text-[#007185] ml-1">12,453 ratings</span>
              </div>

              {/* Condition Badge */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-bold text-green-700">Score: 95</span>
                </div>
                <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
                  <Award className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-bold text-green-700">Grade A</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-700 bg-blue-50 border border-blue-100 px-3 py-2 rounded-lg">
                <MapPin className="w-4 h-4 text-[#007185]" />
                <span>
                  <strong>Whitefield</strong> — 4km away from you
                </span>
                <Navigation className="w-3 h-3 text-[#007185] ml-auto" />
              </div>

              {/* Price */}
              <div className="mb-4 p-4 bg-[#fef9ee] border border-[#fce4a8] rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
                    -{discount}%
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ${originalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm">$</span>
                  <span className="text-3xl font-bold text-[#0f1111]">
                    {Math.floor(relifePrice)}
                  </span>
                  <span className="text-sm">
                    {(relifePrice % 1).toFixed(2).slice(1)}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                  <Leaf className="w-3 h-3 text-green-600" />
                  ReLife Price • You save ${(originalPrice - relifePrice).toFixed(2)}
                </p>
              </div>

              {/* Transfer info */}
              <div className="flex items-center gap-2 text-xs text-gray-600 mb-4">
                <Clock className="w-3 h-3" />
                <span>Available for pickup today • Offer expires in 3h 42m</span>
              </div>

              {/* Reserve Button */}
              <button
                onClick={handleReserve}
                className="w-full bg-gradient-to-r from-[#ffd814] to-[#f7ca00] hover:from-[#f7ca00] hover:to-[#efc000] text-[#0f1111] font-bold py-3 rounded-full text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
              >
                Reserve Product
              </button>

              <p className="text-xs text-center text-gray-500 mt-2 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" />
                Amazon A-to-Z Guarantee applies • Full quality verified
              </p>
            </div>
          </div>

          {/* Product Passport Section */}
          <div className="border-t border-gray-100 p-5 bg-gray-50">
            <h3 className="text-sm font-bold text-[#0f1111] mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#007185]" />
              Product Passport — Verified History
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div className="bg-white rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500">Original Purchase</p>
                <p className="text-sm font-medium">Nov 15, 2024</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500">Usage Duration</p>
                <p className="text-sm font-medium">30 days</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500">AI Condition</p>
                <p className="text-sm font-medium text-green-600">95/100</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500">Previous Owners</p>
                <p className="text-sm font-medium">1</p>
              </div>
            </div>
          </div>
        </div>

        {/* Green Credits Banner */}
        <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
            <Leaf className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-green-800">
              Earn +25 Green Credits with this purchase
            </p>
            <p className="text-xs text-green-700">
              You're saving 2.4kg CO₂ by choosing ReLife over new. Credits redeemable on future orders.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ─── RESERVED / CONFIRMATION VIEW ───
  if (step === "reserved") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-[#0f1111] mb-2">
            Product Reserved! 🎉
          </h1>
          <p className="text-sm text-gray-600">
            The Sony WH-1000XM5 has been locked for you, Sahil.
          </p>
        </div>

        {/* Reservation Details Card */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm mb-6">
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white p-4 flex items-center gap-3">
            <Package className="w-6 h-6" />
            <div>
              <p className="font-bold text-sm">Reservation Confirmed</p>
              <p className="text-xs text-green-100">
                Status: RESERVED • Direct Transfer
              </p>
            </div>
            <span className="ml-auto bg-white/20 text-xs px-3 py-1 rounded-full font-medium">
              #RL-2024-4892
            </span>
          </div>

          <div className="p-5">
            {/* Product row */}
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100 mb-4">
              <img
                src="https://picsum.photos/seed/headphones/400/400"
                alt="Sony WH-1000XM5"
                className="w-16 h-16 object-contain rounded-lg border border-gray-100"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-[#0f1111]">
                  Sony WH-1000XM5 Wireless Noise Cancelling Headphones
                </p>
                <p className="text-xs text-gray-500">Grade A • Condition 95/100</p>
              </div>
              <p className="text-lg font-bold text-[#0f1111]">$278.40</p>
            </div>

            {/* Logistics Flow */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5 mb-4">
              <h3 className="text-sm font-bold text-[#0f1111] mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#007185]" />
                Direct Logistics — Warehouse Skipped
              </h3>

              {/* Flow Diagram */}
              <div className="flex items-center justify-between gap-2">
                {/* Step 1 */}
                <div className="flex-1 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-[#007185] shadow-sm">
                    <Package className="w-5 h-5 text-[#007185]" />
                  </div>
                  <p className="text-xs font-medium text-[#0f1111]">Original Owner</p>
                  <p className="text-[10px] text-gray-500">Drops off item</p>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center">
                  <ArrowRight className="w-5 h-5 text-[#007185]" />
                  <p className="text-[10px] text-[#007185] font-medium mt-0.5">Today</p>
                </div>

                {/* Step 2 */}
                <div className="flex-1 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-amber-400 shadow-sm">
                    <MapPin className="w-5 h-5 text-amber-600" />
                  </div>
                  <p className="text-xs font-medium text-[#0f1111]">Amazon Pickup</p>
                  <p className="text-[10px] text-gray-500">Whitefield Hub</p>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center">
                  <ArrowRight className="w-5 h-5 text-[#007185]" />
                  <p className="text-[10px] text-[#007185] font-medium mt-0.5">Same day</p>
                </div>

                {/* Step 3 */}
                <div className="flex-1 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-green-500 shadow-sm">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-xs font-medium text-[#0f1111]">You (Sahil)</p>
                  <p className="text-[10px] text-gray-500">Pickup ready</p>
                </div>
              </div>

              {/* Key insight */}
              <div className="mt-4 pt-3 border-t border-blue-200 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <p className="text-xs text-[#0f1111]">
                  <strong>Warehouse Skipped:</strong> Direct Amazon Pickup scheduled from original owner to you.
                  Estimated ready by <strong>today, 5:00 PM</strong>.
                </p>
              </div>
            </div>

            {/* Summary Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">You Saved</p>
                <p className="text-lg font-bold text-green-600">$69.60</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Green Credits Earned</p>
                <p className="text-lg font-bold text-green-600">+25</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">CO₂ Prevented</p>
                <p className="text-lg font-bold text-green-600">2.4 kg</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Delivery Speed</p>
                <p className="text-lg font-bold text-[#007185]">Same Day</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notification to Seller */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm mb-6">
          <h3 className="text-sm font-bold text-[#0f1111] mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#007185]" />
            Transfer Status
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
              <div>
                <p className="text-sm font-medium text-[#0f1111]">Original owner notified</p>
                <p className="text-xs text-gray-600">
                  They've been asked to drop off at Whitefield Amazon Pickup Point
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <Clock className="w-5 h-5 text-[#007185] shrink-0" />
              <div>
                <p className="text-sm font-medium text-[#0f1111]">Awaiting drop-off</p>
                <p className="text-xs text-gray-600">
                  You'll be notified as soon as the item is ready for your pickup
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => setStep("browsing")}
            className="flex-1 py-3 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Back to Shopping
          </button>
          <a
            href="/dashboard"
            className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-sm font-bold rounded-full flex items-center justify-center gap-2 shadow-sm"
          >
            <Leaf className="w-4 h-4" />
            View Dashboard
          </a>
        </div>
      </div>
    );
  }

  return null;
}
