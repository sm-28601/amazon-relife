"use client";

import Link from "next/link";
import { Search, ShoppingCart, MapPin, Menu, Leaf } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header>
      {/* Top Nav */}
      <div className="bg-[#131921] text-white">
        <div className="max-w-[1500px] mx-auto flex items-center gap-2 px-4 py-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 px-2 py-1 border border-transparent hover:border-white rounded">
            <span className="text-xl font-bold">amazon</span>
            <span className="text-[#febd69] text-sm">.relife</span>
            <Leaf className="w-4 h-4 text-green-400" />
          </Link>

          {/* Deliver to */}
          <div className="hidden md:flex items-center gap-1 px-2 py-1 border border-transparent hover:border-white rounded cursor-pointer">
            <MapPin className="w-5 h-5 text-white" />
            <div className="text-xs">
              <p className="text-gray-300">Deliver to</p>
              <p className="font-bold text-sm">New York 10001</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 flex mx-4">
            <select className="bg-[#f3f3f3] text-black text-xs px-2 rounded-l-md border-r border-gray-300 hidden md:block">
              <option>All</option>
              <option>Electronics</option>
              <option>Home & Kitchen</option>
              <option>Clothing</option>
              <option>Beauty</option>
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Amazon ReLife"
              className="flex-1 px-3 py-2 text-black text-sm focus:outline-none"
            />
            <button className="bg-[#febd69] px-4 rounded-r-md hover:bg-[#f3a847]">
              <Search className="w-5 h-5 text-[#131921]" />
            </button>
          </div>

          {/* Account */}
          <div className="hidden md:block px-2 py-1 border border-transparent hover:border-white rounded cursor-pointer">
            <p className="text-xs text-gray-300">Hello, Sign in</p>
            <p className="text-sm font-bold">Account & Lists</p>
          </div>

          {/* Orders */}
          <Link
            href="/orders"
            className="hidden md:block px-2 py-1 border border-transparent hover:border-white rounded"
          >
            <p className="text-xs text-gray-300">Returns</p>
            <p className="text-sm font-bold">& Orders</p>
          </Link>

          {/* Cart */}
          <Link href="/cart" className="flex items-center px-2 py-1 border border-transparent hover:border-white rounded">
            <div className="relative">
              <ShoppingCart className="w-8 h-8" />
              <span className="absolute -top-1 right-0 bg-[#f08804] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </div>
            <span className="hidden md:inline font-bold text-sm ml-1">Cart</span>
          </Link>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="bg-[#232f3e] text-white text-sm">
        <div className="max-w-[1500px] mx-auto flex items-center gap-1 px-4 py-1 overflow-x-auto">
          <button className="flex items-center gap-1 px-2 py-1 border border-transparent hover:border-white rounded whitespace-nowrap">
            <Menu className="w-5 h-5" />
            All
          </button>
          <Link href="/" className="px-2 py-1 border border-transparent hover:border-white rounded whitespace-nowrap">
            Today&apos;s Deals
          </Link>
          <Link href="/" className="px-2 py-1 border border-transparent hover:border-white rounded whitespace-nowrap">
            Customer Service
          </Link>
          <Link href="/" className="px-2 py-1 border border-transparent hover:border-white rounded whitespace-nowrap">
            Registry
          </Link>
          <Link href="/" className="px-2 py-1 border border-transparent hover:border-white rounded whitespace-nowrap">
            Gift Cards
          </Link>
          <Link href="/" className="px-2 py-1 border border-transparent hover:border-white rounded whitespace-nowrap">
            Sell
          </Link>
          <Link
            href="/relife"
            className="px-2 py-1 border border-transparent hover:border-white rounded whitespace-nowrap text-green-400 font-bold flex items-center gap-1"
          >
            <Leaf className="w-4 h-4" />
            ReLife Deals
          </Link>
        </div>
      </div>
    </header>
  );
}
