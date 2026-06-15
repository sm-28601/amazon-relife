"use client";

import { products } from "@/data/products";
import { useParams, useRouter } from "next/navigation";
import { Leaf, ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";

export default function ReturnPage() {
  const params = useParams();
  const router = useRouter();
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

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* ReLife Badge */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3">
        <Leaf className="w-8 h-8 text-green-600" />
        <div>
          <p className="font-bold text-green-800">Amazon ReLife Return</p>
          <p className="text-sm text-green-700">
            AI-powered sustainable returns — your item finds its next best owner
          </p>
        </div>
      </div>

      {/* Product Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex items-center gap-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-20 h-20 object-contain rounded"
          />
          <div>
            <h2 className="text-sm font-medium line-clamp-2">{product.title}</h2>
            <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Step 1: Select Return Reason */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-[#007185]" />
          Why are you returning this item?
        </h2>

        <div className="space-y-3">
          {[
            "No longer needed",
            "Better price available",
            "Item arrived too late",
            "Bought by mistake",
            "Item defective or doesn't work",
            "Product and description don't match",
          ].map((reason) => (
            <button
              key={reason}
              onClick={() => router.push(`/return/${product.id}/verify`)}
              className="w-full text-left flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-[#007185] hover:bg-[#f0f8ff] transition-colors"
            >
              <span className="text-sm">{reason}</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 p-3 rounded-lg">
            <Leaf className="w-4 h-4" />
            <span>
              <strong>ReLife AI is ready.</strong> After selecting a reason, our AI
              will guide you through quick item verification to find the best next
              owner nearby.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
