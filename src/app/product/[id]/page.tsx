"use client";

import { products } from "@/data/products";
import { useParams } from "next/navigation";
import { Star, ShoppingCart, MapPin, Shield, Leaf } from "lucide-react";
import Link from "next/link";

export default function ProductPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="max-w-[1500px] mx-auto px-4 py-8">
        <p className="text-lg">Product not found.</p>
        <Link href="/" className="text-[#007185] hover:underline">
          Go back to home
        </Link>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="max-w-[1500px] mx-auto px-4 py-6">
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="flex items-center justify-center bg-white p-8">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-96 object-contain rounded"
            />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-xl md:text-2xl font-medium text-[#0f1111] mb-2">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-[#ffa41c] text-[#ffa41c]"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-[#007185]">
                {product.reviewCount.toLocaleString()} ratings
              </span>
            </div>

            <hr className="mb-3" />

            {/* Price */}
            <div className="mb-4">
              {discount > 0 && (
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-red-600 text-white text-sm px-2 py-0.5 rounded">
                    -{discount}%
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-sm">$</span>
                <span className="text-3xl font-light text-[#0f1111]">
                  {Math.floor(product.price)}
                </span>
                <span className="text-sm">
                  {(product.price % 1).toFixed(2).slice(1)}
                </span>
              </div>
              {product.isPrime && (
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-sm font-bold text-[#007185]">prime</span>
                  <span className="text-sm text-gray-600">
                    FREE delivery <strong>Tomorrow</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-gray-700 mb-4">{product.description}</p>

            {/* Delivery */}
            <div className="flex items-center gap-2 text-sm mb-4">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span className="text-[#007185]">
                Deliver to New York 10001
              </span>
            </div>

            <p className="text-lg text-green-700 font-medium mb-4">In Stock</p>

            {/* Buttons */}
            <div className="space-y-2">
              <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-sm font-medium py-2 px-4 rounded-full">
                Add to Cart
              </button>
              <button className="w-full bg-[#ffa41c] hover:bg-[#fa8900] text-sm font-medium py-2 px-4 rounded-full">
                Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-4 mt-4 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4" />
                <span>Secure transaction</span>
              </div>
              <div className="flex items-center gap-1">
                <Leaf className="w-4 h-4 text-green-600" />
                <span className="text-green-600">ReLife Eligible</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
