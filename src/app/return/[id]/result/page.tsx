"use client";

import { products } from "@/data/products";
import { useParams } from "next/navigation";
import {
  Leaf,
  CheckCircle,
  Users,
  Zap,
  ArrowRight,
  Shield,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

export default function ResultPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="max-w-[1500px] mx-auto px-4 py-8">
        <p className="text-lg">Product not found.</p>
        <Link href="/orders" className="text-[#007185] hover:underline">
          Back to Orders
        </Link>
      </div>
    );
  }

  // Mocked AI results
  const aiResult = {
    conditionScore: 87,
    grade: "A-",
    confidence: 94.2,
    decision: "Instant ReHome" as const,
    estimatedValue: Math.round(product.price * 0.7),
    matchedBuyers: 3,
    nearestBuyer: "0.8 miles away",
    co2Saved: "2.4 kg",
    greenCredits: 50,
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-6 text-sm">
        <span className="text-green-600 font-medium">✓ Reason</span>
        <span className="text-gray-300">→</span>
        <span className="text-green-600 font-medium">✓ Verified</span>
        <span className="text-gray-300">→</span>
        <span className="text-green-600 font-medium">✓ AI Inspected</span>
        <span className="text-gray-300">→</span>
        <span className="text-[#007185] font-bold">Decision</span>
      </div>

      {/* AI Result Card */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <h2 className="text-lg font-bold text-green-800">
            AI Inspection Complete
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-white rounded-lg p-3 text-center border border-green-100">
            <p className="text-2xl font-bold text-[#0f1111]">
              {aiResult.conditionScore}
            </p>
            <p className="text-xs text-gray-600">Condition Score</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center border border-green-100">
            <p className="text-2xl font-bold text-[#0f1111]">
              {aiResult.grade}
            </p>
            <p className="text-xs text-gray-600">Grade</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center border border-green-100">
            <p className="text-2xl font-bold text-[#0f1111]">
              {aiResult.confidence}%
            </p>
            <p className="text-xs text-gray-600">Confidence</p>
          </div>
        </div>

        {/* Decision */}
        <div className="bg-white rounded-lg p-4 border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <p className="font-bold text-[#0f1111]">
              Decision: {aiResult.decision}
            </p>
          </div>
          <p className="text-sm text-gray-600">
            Your item qualifies for instant local matching. It will be listed for
            nearby buyers at a discounted price with same-day transfer.
          </p>
        </div>
      </div>

      {/* Matching Preview */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="font-bold text-[#0f1111] mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#007185]" />
          Nearby Buyer Matches
        </h3>

        <div className="space-y-3">
          {Array.from({ length: aiResult.matchedBuyers }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-lg bg-[#f0f8ff] border border-[#d5e9f7]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#007185] text-white flex items-center justify-center text-sm font-bold">
                  {String.fromCharCode(65 + i)}
                </div>
                <div>
                  <p className="text-sm font-medium">Buyer {String.fromCharCode(65 + i)}</p>
                  <p className="text-xs text-gray-500">
                    {(0.8 + i * 0.6).toFixed(1)} miles away • High intent
                  </p>
                </div>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                {95 - i * 5}% match
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Value Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="font-bold text-[#0f1111] mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          Your ReLife Summary
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500">Refund Value</p>
            <p className="font-bold text-lg">${aiResult.estimatedValue}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500">Green Credits Earned</p>
            <p className="font-bold text-lg text-green-600">
              +{aiResult.greenCredits}
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500">CO₂ Saved</p>
            <p className="font-bold text-lg text-green-600">
              {aiResult.co2Saved}
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500">Transfer Method</p>
            <p className="font-bold text-sm">Amazon Pickup Point</p>
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="flex gap-3">
        <button className="flex-1 bg-[#ffd814] hover:bg-[#f7ca00] text-sm font-bold py-3 rounded-full flex items-center justify-center gap-2">
          <Leaf className="w-4 h-4" />
          Confirm ReLife Return
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-500 mt-3 justify-center">
        <Shield className="w-4 h-4" />
        <span>
          Full refund guaranteed • Product Passport will track ownership transfer
        </span>
      </div>
    </div>
  );
}
