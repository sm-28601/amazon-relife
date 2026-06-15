import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-shadow flex flex-col"
    >
      {/* Image */}
      <div className="w-full h-48 flex items-center justify-center mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain rounded"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-sm text-[#0f1111] line-clamp-2 hover:text-[#c45500] mb-1">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-1">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-[#ffa41c] text-[#ffa41c]"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-[#007185]">
            {product.reviewCount.toLocaleString()}
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-1">
            <span className="text-xs">$</span>
            <span className="text-xl font-medium text-[#0f1111]">
              {Math.floor(product.price)}
            </span>
            <span className="text-xs">
              {(product.price % 1).toFixed(2).slice(1)}
            </span>
          </div>
          {product.originalPrice > product.price && (
            <p className="text-xs text-gray-500">
              List: <span className="line-through">${product.originalPrice.toFixed(2)}</span>
            </p>
          )}
          {product.isPrime && (
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs font-bold text-[#007185] bg-[#f0f8ff] px-1 rounded">
                prime
              </span>
              <span className="text-xs text-gray-600">FREE Delivery</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
