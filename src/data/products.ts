export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  description: string;
  isPrime: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    price: 348.0,
    originalPrice: 399.99,
    image: "https://picsum.photos/seed/headphones/400/400",
    rating: 4.7,
    reviewCount: 12453,
    category: "Electronics",
    description:
      "Industry-leading noise canceling with Auto NC Optimizer. Crystal-clear hands-free calling with 4 beamforming microphones.",
    isPrime: true,
  },
  {
    id: "2",
    title: "Apple iPad Air (5th Generation) 64GB WiFi",
    price: 559.0,
    originalPrice: 599.99,
    image: "https://picsum.photos/seed/ipad/400/400",
    rating: 4.8,
    reviewCount: 8921,
    category: "Electronics",
    description:
      "Stunning 10.9-inch Liquid Retina display with True Tone. Apple M1 chip delivers next-level performance.",
    isPrime: true,
  },
  {
    id: "3",
    title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker, 6 Quart",
    price: 89.95,
    originalPrice: 99.99,
    image: "https://picsum.photos/seed/instantpot/400/400",
    rating: 4.6,
    reviewCount: 34567,
    category: "Home & Kitchen",
    description:
      "7-in-1 functionality: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, food warmer, and yogurt maker.",
    isPrime: true,
  },
  {
    id: "4",
    title: "Levi's Men's 501 Original Fit Jeans",
    price: 46.99,
    originalPrice: 69.5,
    image: "https://picsum.photos/seed/jeans/400/400",
    rating: 4.4,
    reviewCount: 5678,
    category: "Clothing",
    description:
      "The original blue jean since 1873. Straight leg with a button fly. Sits at the waist.",
    isPrime: false,
  },
  {
    id: "5",
    title: "Kindle Paperwhite (16 GB) - Now with a 6.8\" display",
    price: 139.99,
    originalPrice: 149.99,
    image: "https://picsum.photos/seed/kindle/400/400",
    rating: 4.7,
    reviewCount: 19234,
    category: "Electronics",
    description:
      "The thinnest, lightest Kindle Paperwhite yet with a flush-front design and 300 ppi glare-free display.",
    isPrime: true,
  },
  {
    id: "6",
    title: "COSRX Snail Mucin 96% Power Repairing Essence",
    price: 13.59,
    originalPrice: 25.0,
    image: "https://picsum.photos/seed/skincare/400/400",
    rating: 4.6,
    reviewCount: 45678,
    category: "Beauty",
    description:
      "Lightweight essence formulated with 96.3% Snail Secretion Filtrate for skin repair and hydration.",
    isPrime: true,
  },
  {
    id: "7",
    title: "SAMSUNG 65-Inch Class OLED 4K S90D Series Smart TV",
    price: 1597.99,
    originalPrice: 1899.99,
    image: "https://picsum.photos/seed/tv/400/400",
    rating: 4.5,
    reviewCount: 2345,
    category: "Electronics",
    description:
      "OLED HDR+ with pure blacks and incredible contrast. Neural Quantum Processor 4K with AI Upscaling.",
    isPrime: true,
  },
  {
    id: "8",
    title: "Anker USB C Charger, 65W GaN Fast Charger",
    price: 27.99,
    originalPrice: 35.99,
    image: "https://picsum.photos/seed/charger/400/400",
    rating: 4.7,
    reviewCount: 8765,
    category: "Electronics",
    description:
      "Compact 65W USB-C charger with GaN technology. Charges laptops, tablets, and phones at full speed.",
    isPrime: true,
  },
];

export const orders = [
  {
    id: "ORDER-2024-001",
    productId: "1",
    product: products[0],
    orderDate: "2024-11-15",
    deliveryDate: "2024-11-18",
    status: "Delivered",
  },
  {
    id: "ORDER-2024-002",
    productId: "2",
    product: products[1],
    orderDate: "2024-11-20",
    deliveryDate: "2024-11-23",
    status: "Delivered",
  },
  {
    id: "ORDER-2024-003",
    productId: "3",
    product: products[2],
    orderDate: "2024-12-01",
    deliveryDate: "2024-12-04",
    status: "Delivered",
  },
  {
    id: "ORDER-2024-004",
    productId: "5",
    product: products[4],
    orderDate: "2024-12-10",
    deliveryDate: "2024-12-13",
    status: "Delivered",
  },
];
