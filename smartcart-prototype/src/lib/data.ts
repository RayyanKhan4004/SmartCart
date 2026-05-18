export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  mode: "standard" | "group-buy" | "split-buy" | "gifting";
  groupSize?: number;
  currentMembers?: number;
  discount?: number;
  deadline?: string;
  rating: number;
  reviews: number;
}

export interface GroupBuy {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  targetSize: number;
  currentMembers: number;
  discountedPrice: number;
  originalPrice: number;
  deadline: string;
  creator: string;
  status: "active" | "completed" | "expired";
}

export interface SplitBuy {
  id: number;
  productName: string;
  productImage: string;
  totalCost: number;
  contributed: number;
  targetContributors: number;
  currentContributors: number;
  contributors: { name: string; amount: number; avatar: string }[];
  deadline: string;
  status: "active" | "completed" | "expired";
}

export interface GiftEvent {
  id: number;
  recipientName: string;
  recipientAvatar: string;
  occasion: string;
  date: string;
  productName: string;
  productImage: string;
  productPrice: number;
  collected: number;
  contributors: number;
  targetContributors: number;
  status: "active" | "surprised" | "expired";
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description: "Premium noise-cancelling headphones with 30hr battery life",
    price: 79.99,
    originalPrice: 129.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Electronics",
    mode: "group-buy",
    groupSize: 5,
    currentMembers: 3,
    discount: 38,
    deadline: "2 days left",
    rating: 4.5,
    reviews: 234,
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    description: "Fitness tracking, heart rate monitor, GPS enabled",
    price: 199.99,
    originalPrice: 299.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "Electronics",
    mode: "split-buy",
    deadline: "5 days left",
    rating: 4.8,
    reviews: 189,
  },
  {
    id: 3,
    name: "Organic Coffee Maker",
    description: "Eco-friendly drip coffee maker with timer",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
    category: "Home & Kitchen",
    mode: "standard",
    rating: 4.2,
    reviews: 567,
  },
  {
    id: 4,
    name: "Premium Yoga Mat Set",
    description: "Non-slip mat with blocks, strap, and carrying bag",
    price: 59.99,
    originalPrice: 89.99,
    image:
      "https://images.unsplash.com/photo-1746796751590-a8c0f15d4900?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400&h=400&fit=crop",
    category: "Sports & Fitness",
    mode: "group-buy",
    groupSize: 4,
    currentMembers: 2,
    discount: 33,
    deadline: "3 days left",
    rating: 4.6,
    reviews: 312,
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    description: "RGB backlit, cherry MX switches, aluminum frame",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    category: "Electronics",
    mode: "gifting",
    deadline: "Birthday in 7 days",
    rating: 4.7,
    reviews: 445,
  },
  {
    id: 6,
    name: "Portable Bluetooth Speaker",
    description: "Waterproof, 20hr battery, deep bass",
    price: 39.99,
    originalPrice: 59.99,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    category: "Electronics",
    mode: "group-buy",
    groupSize: 6,
    currentMembers: 4,
    discount: 33,
    deadline: "1 day left",
    rating: 4.4,
    reviews: 678,
  },
  {
    id: 7,
    name: "Designer Backpack",
    description: "Water-resistant, laptop compartment, ergonomic design",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    category: "Fashion",
    mode: "standard",
    rating: 4.3,
    reviews: 234,
  },
  {
    id: 8,
    name: "4K Action Camera",
    description: "Waterproof, image stabilization, wide angle lens",
    price: 249.99,
    originalPrice: 349.99,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
    category: "Electronics",
    mode: "split-buy",
    deadline: "4 days left",
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 9,
    name: "Smart Home Hub",
    description: "Control all your smart devices from one place",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400&h=400&fit=crop",
    category: "Smart Home",
    mode: "gifting",
    deadline: "Birthday in 3 days",
    rating: 4.5,
    reviews: 89,
  },
  {
    id: 10,
    name: "Running Shoes Pro",
    description: "Lightweight, breathable, responsive cushioning",
    price: 119.99,
    originalPrice: 159.99,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Sports & Fitness",
    mode: "group-buy",
    groupSize: 3,
    currentMembers: 1,
    discount: 25,
    deadline: "6 days left",
    rating: 4.7,
    reviews: 892,
  },
  {
    id: 11,
    name: "Espresso Machine",
    description: "15-bar pressure, milk frother, compact design",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
    category: "Home & Kitchen",
    mode: "split-buy",
    deadline: "8 days left",
    rating: 4.6,
    reviews: 345,
  },
  {
    id: 12,
    name: "Wireless Earbuds",
    description: "Active noise cancellation, 24hr battery, IPX5",
    price: 69.99,
    originalPrice: 99.99,
    image:
      "https://images.unsplash.com/photo-1655560378428-7605bda51749?w=400&h=400&fit=crop",
    category: "Electronics",
    mode: "standard",
    rating: 4.4,
    reviews: 1234,
  },
];

export const groupBuys: GroupBuy[] = [
  {
    id: 1,
    productId: 1,
    productName: "Wireless Bluetooth Headphones",
    productImage:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    targetSize: 5,
    currentMembers: 3,
    discountedPrice: 79.99,
    originalPrice: 129.99,
    deadline: "2 days left",
    creator: "Alex M.",
    status: "active",
  },
  {
    id: 2,
    productId: 4,
    productName: "Premium Yoga Mat Set",
    productImage:
      "https://images.unsplash.com/photo-1591291621164-2c6367723315?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400&h=400&fit=crop",
    targetSize: 4,
    currentMembers: 2,
    discountedPrice: 59.99,
    originalPrice: 89.99,
    deadline: "3 days left",
    creator: "Sarah K.",
    status: "active",
  },
  {
    id: 3,
    productId: 6,
    productName: "Portable Bluetooth Speaker",
    productImage:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    targetSize: 6,
    currentMembers: 4,
    discountedPrice: 39.99,
    originalPrice: 59.99,
    deadline: "1 day left",
    creator: "Mike R.",
    status: "active",
  },
  {
    id: 4,
    productId: 10,
    productName: "Running Shoes Pro",
    productImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    targetSize: 3,
    currentMembers: 1,
    discountedPrice: 119.99,
    originalPrice: 159.99,
    deadline: "6 days left",
    creator: "Emma L.",
    status: "active",
  },
];

export const splitBuys: SplitBuy[] = [
  {
    id: 1,
    productName: "Smart Watch Pro",
    productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    totalCost: 199.99,
    contributed: 133.32,
    targetContributors: 3,
    currentContributors: 2,
    contributors: [
      { name: "You", amount: 66.66, avatar: "Y" },
      { name: "John D.", amount: 66.66, avatar: "J" },
    ],
    deadline: "5 days left",
    status: "active",
  },
  {
    id: 2,
    productName: "4K Action Camera",
    productImage: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
    totalCost: 249.99,
    contributed: 124.99,
    targetContributors: 4,
    currentContributors: 2,
    contributors: [
      { name: "You", amount: 62.49, avatar: "Y" },
      { name: "Lisa P.", amount: 62.50, avatar: "L" },
    ],
    deadline: "4 days left",
    status: "active",
  },
  {
    id: 3,
    productName: "Espresso Machine",
    productImage: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
    totalCost: 199.99,
    contributed: 199.99,
    targetContributors: 2,
    currentContributors: 2,
    contributors: [
      { name: "You", amount: 99.99, avatar: "Y" },
      { name: "Tom H.", amount: 100.00, avatar: "T" },
    ],
    deadline: "Completed",
    status: "completed",
  },
];

export const giftEvents: GiftEvent[] = [
  {
    id: 1,
    recipientName: "Sarah Johnson",
    recipientAvatar: "SJ",
    occasion: "Birthday",
    date: "Dec 25, 2024",
    productName: "Mechanical Gaming Keyboard",
    productImage: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    productPrice: 149.99,
    collected: 89.99,
    contributors: 3,
    targetContributors: 5,
    status: "active",
  },
  {
    id: 2,
    recipientName: "Mike Chen",
    recipientAvatar: "MC",
    occasion: "Birthday",
    date: "Dec 21, 2024",
    productName: "Smart Home Hub",
    productImage: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400&h=400&fit=crop",
    productPrice: 129.99,
    collected: 129.99,
    contributors: 4,
    targetContributors: 4,
    status: "surprised",
  },
];
