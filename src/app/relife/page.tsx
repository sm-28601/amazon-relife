import { Leaf, Clock, MapPin, Shield } from "lucide-react";

export default function ReLifePage() {
  const deals = [
    {
      id: 1,
      title: "Sony WH-1000XM5 Headphones",
      originalPrice: 348,
      relifePrice: 243,
      grade: "A-",
      condition: 87,
      distance: "0.8 mi",
      timeLeft: "2h 15m",
      image: "https://picsum.photos/seed/headphones/400/400",
    },
    {
      id: 2,
      title: "iPad Air 5th Gen 64GB",
      originalPrice: 559,
      relifePrice: 391,
      grade: "A",
      condition: 92,
      distance: "1.2 mi",
      timeLeft: "4h 30m",
      image: "https://picsum.photos/seed/ipad/400/400",
    },
    {
      id: 3,
      title: "Kindle Paperwhite 16GB",
      originalPrice: 139.99,
      relifePrice: 97,
      grade: "B+",
      condition: 79,
      distance: "0.4 mi",
      timeLeft: "1h 45m",
      image: "https://picsum.photos/seed/kindle/400/400",
    },
  ];

  return (
    <div className="max-w-[1500px] mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Leaf className="w-8 h-8 text-green-600" />
        <div>
          <h1 className="text-2xl font-bold text-[#0f1111]">ReLife Deals</h1>
          <p className="text-sm text-gray-600">
            AI-verified pre-owned items from nearby returns. Same-day pickup.
          </p>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* ReLife Badge */}
            <div className="bg-green-600 text-white text-xs px-3 py-1 flex items-center gap-1">
              <Leaf className="w-3 h-3" />
              <span className="font-medium">ReLife Verified</span>
              <span className="ml-auto">Grade: {deal.grade}</span>
            </div>

            {/* Image */}
            <div className="p-4 flex items-center justify-center h-48">
              <img
                src={deal.image}
                alt={deal.title}
                className="max-h-full object-contain rounded"
              />
            </div>

            {/* Details */}
            <div className="p-4 border-t border-gray-100">
              <h3 className="text-sm font-medium line-clamp-2 mb-2">
                {deal.title}
              </h3>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-xl font-bold text-[#0f1111]">
                  ${deal.relifePrice}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ${deal.originalPrice}
                </span>
                <span className="text-sm text-red-600 font-medium">
                  -
                  {Math.round(
                    ((deal.originalPrice - deal.relifePrice) /
                      deal.originalPrice) *
                      100
                  )}
                  %
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {deal.condition}% condition
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {deal.distance}
                </span>
                <span className="flex items-center gap-1 text-orange-600">
                  <Clock className="w-3 h-3" />
                  {deal.timeLeft}
                </span>
              </div>

              <button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-2">
                <Leaf className="w-4 h-4" />
                Reserve Now (+25 Green Credits)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
