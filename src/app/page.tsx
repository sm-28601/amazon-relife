import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Leaf, TrendingUp, Truck, Shield } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#232f3e] to-[#37475a] text-white">
        <div className="max-w-[1500px] mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Leaf className="w-8 h-8 text-green-400" />
                <span className="text-green-400 font-semibold text-lg">
                  Amazon ReLife
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                Returns Reimagined.
                <br />
                <span className="text-green-400">Sustainability Delivered.</span>
              </h1>
              <p className="text-gray-300 text-sm md:text-base max-w-lg">
                Skip the warehouse. Our AI matches returned items with nearby buyers
                for instant transfer — saving time, money, and the planet.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">2,847</p>
                <p className="text-xs text-gray-300">Items ReHomed</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">12.4T</p>
                <p className="text-xs text-gray-300">CO₂ Saved</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">$45K</p>
                <p className="text-xs text-gray-300">Customer Savings</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">89%</p>
                <p className="text-xs text-gray-300">ReLife Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Value Props */}
      <div className="max-w-[1500px] mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 flex items-center gap-3 border border-gray-200">
            <TrendingUp className="w-8 h-8 text-[#007185] shrink-0" />
            <div>
              <p className="font-semibold text-sm">Save up to 40%</p>
              <p className="text-xs text-gray-600">On verified pre-owned items near you</p>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 flex items-center gap-3 border border-gray-200">
            <Truck className="w-8 h-8 text-[#007185] shrink-0" />
            <div>
              <p className="font-semibold text-sm">Same-Day Transfer</p>
              <p className="text-xs text-gray-600">Direct local pickup, no warehouse needed</p>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 flex items-center gap-3 border border-gray-200">
            <Shield className="w-8 h-8 text-[#007185] shrink-0" />
            <div>
              <p className="font-semibold text-sm">AI Verified Quality</p>
              <p className="text-xs text-gray-600">Condition graded by AWS Rekognition</p>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <h2 className="text-xl font-bold text-[#0f1111] mb-4">
          Trending Products
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
