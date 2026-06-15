import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  return (
    <div className="max-w-[1500px] mx-auto px-4 py-6">
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#0f1111] mb-2">
          Your Amazon Cart is empty
        </h1>
        <p className="text-sm text-gray-600 mb-4">
          Check out today&apos;s deals or start shopping for your next item.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#ffd814] hover:bg-[#f7ca00] text-sm font-medium py-2 px-6 rounded-full"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
