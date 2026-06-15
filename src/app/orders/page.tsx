"use client";

import { orders } from "@/data/products";
import Link from "next/link";
import { Package, RotateCcw, Sparkles } from "lucide-react";

export default function OrdersPage() {
  return (
    <div className="max-w-[1500px] mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[#0f1111]">Your Orders</h1>
        <Link
          href="/demo"
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          Try ReLife Demo
        </Link>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden"
          >
            {/* Order Header */}
            <div className="bg-[#f0f2f2] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm border-b">
              <div className="flex gap-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase">Order Placed</p>
                  <p>{order.orderDate}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Total</p>
                  <p>${order.product.price.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Ship To</p>
                  <p className="text-[#007185]">John D.</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase">Order # {order.id}</p>
              </div>
            </div>

            {/* Order Body */}
            <div className="p-4 flex flex-col md:flex-row items-start gap-4">
              {/* Status */}
              <div className="md:flex-1">
                <p className="font-bold text-green-700 mb-1">
                  {order.status === "Delivered"
                    ? `Delivered ${order.deliveryDate}`
                    : order.status}
                </p>
              </div>

              {/* Product Info */}
              <div className="flex gap-4 flex-1">
                <img
                  src={order.product.image}
                  alt={order.product.title}
                  className="w-20 h-20 object-contain rounded"
                />
                <div className="flex-1">
                  <Link
                    href={`/product/${order.product.id}`}
                    className="text-sm text-[#007185] hover:underline line-clamp-2"
                  >
                    {order.product.title}
                  </Link>
                  <p className="text-xs text-gray-500 mt-1">
                    {order.product.category}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 min-w-[160px]">
                <Link
                  href={`/product/${order.product.id}`}
                  className="flex items-center justify-center gap-1 bg-[#f0f2f2] hover:bg-[#e3e6e6] border border-gray-300 text-sm py-1.5 px-4 rounded-lg"
                >
                  <Package className="w-4 h-4" />
                  View Item
                </Link>
                <Link
                  href={`/return/${order.product.id}`}
                  className="flex items-center justify-center gap-1 bg-green-50 hover:bg-green-100 border border-green-300 text-green-700 text-sm py-1.5 px-4 rounded-lg font-medium"
                >
                  <RotateCcw className="w-4 h-4" />
                  Return via ReLife
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
