// Mock data store for the application
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'farmer' | 'customer' | 'admin';
  phone?: string;
  address?: string;
  farmName?: string;
  farmDescription?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: string;
  image: string;
  stock: number;
  farmerId: string;
  farmerName: string;
  farmName: string;
  isOrganic: boolean;
  rating: number;
  reviews: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'processing' | 'completed' | 'failed';
  paymentMethod: string;
  shippingAddress: string;
  createdAt: string;
}

// Demo users
export const USERS: User[] = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@farmdirect.com',
    password: 'admin123',
    role: 'admin',
    isActive: true,
    avatar: '👨‍💼',
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'farmer-1',
    name: 'Rajesh Kumar',
    email: 'rajesh@farm.com',
    password: 'farmer123',
    role: 'farmer',
    phone: '+91 98765 43210',
    address: 'Green Valley Farm, Punjab',
    farmName: 'Green Valley Organics',
    farmDescription: 'Family-owned organic farm specializing in seasonal vegetables and herbs for over 25 years.',
    isActive: true,
    avatar: '👨‍🌾',
    createdAt: '2025-02-15T00:00:00Z'
  },
  {
    id: 'farmer-2',
    name: 'Lakshmi Devi',
    email: 'lakshmi@farm.com',
    password: 'farmer123',
    role: 'farmer',
    phone: '+91 87654 32100',
    address: 'Sunrise Fields, Karnataka',
    farmName: 'Sunrise Natural Farm',
    farmDescription: 'Sustainable farming with traditional methods, growing the freshest produce in the region.',
    isActive: true,
    avatar: '👩‍🌾',
    createdAt: '2025-03-10T00:00:00Z'
  },
  {
    id: 'farmer-3',
    name: 'Arun Patel',
    email: 'arun@farm.com',
    password: 'farmer123',
    role: 'farmer',
    phone: '+91 76543 21000',
    address: 'Fertile Grounds, Gujarat',
    farmName: 'Patel Fresh Produce',
    farmDescription: 'Modern farming techniques combined with organic practices for premium quality vegetables.',
    isActive: true,
    avatar: '👨‍🌾',
    createdAt: '2025-04-01T00:00:00Z'
  },
  {
    id: 'customer-1',
    name: 'Priya Sharma',
    email: 'priya@email.com',
    password: 'customer123',
    role: 'customer',
    phone: '+91 99887 76655',
    address: '42, MG Road, Bangalore',
    isActive: true,
    avatar: '👩',
    createdAt: '2025-05-01T00:00:00Z'
  },
  {
    id: 'customer-2',
    name: 'Vikram Singh',
    email: 'vikram@email.com',
    password: 'customer123',
    role: 'customer',
    phone: '+91 88776 65544',
    address: '15, Park Street, Delhi',
    isActive: true,
    avatar: '👨',
    createdAt: '2025-05-15T00:00:00Z'
  }
];

// Product images as emoji representations (to avoid external deps)
export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Fresh Organic Tomatoes',
    description: 'Vine-ripened organic tomatoes, bursting with flavor. Grown without pesticides in our greenhouse.',
    price: 45,
    unit: 'kg',
    category: 'vegetables',
    image: '🍅',
    stock: 150,
    farmerId: 'farmer-1',
    farmerName: 'Rajesh Kumar',
    farmName: 'Green Valley Organics',
    isOrganic: true,
    rating: 4.8,
    reviews: 124,
    createdAt: '2025-06-01T00:00:00Z'
  },
  {
    id: 'prod-2',
    name: 'Baby Spinach',
    description: 'Tender baby spinach leaves, perfect for salads and smoothies. Harvested fresh every morning.',
    price: 60,
    unit: 'bunch',
    category: 'vegetables',
    image: '🥬',
    stock: 80,
    farmerId: 'farmer-1',
    farmerName: 'Rajesh Kumar',
    farmName: 'Green Valley Organics',
    isOrganic: true,
    rating: 4.6,
    reviews: 89,
    createdAt: '2025-06-02T00:00:00Z'
  },
  {
    id: 'prod-3',
    name: 'Farm Fresh Potatoes',
    description: 'Premium quality potatoes from the fertile plains. Perfect for any dish.',
    price: 30,
    unit: 'kg',
    category: 'vegetables',
    image: '🥔',
    stock: 300,
    farmerId: 'farmer-2',
    farmerName: 'Lakshmi Devi',
    farmName: 'Sunrise Natural Farm',
    isOrganic: false,
    rating: 4.5,
    reviews: 203,
    createdAt: '2025-06-03T00:00:00Z'
  },
  {
    id: 'prod-4',
    name: 'Green Capsicum',
    description: 'Crisp and fresh bell peppers, ideal for stir-fries and salads.',
    price: 55,
    unit: 'kg',
    category: 'vegetables',
    image: '🫑',
    stock: 100,
    farmerId: 'farmer-2',
    farmerName: 'Lakshmi Devi',
    farmName: 'Sunrise Natural Farm',
    isOrganic: true,
    rating: 4.7,
    reviews: 67,
    createdAt: '2025-06-04T00:00:00Z'
  },
  {
    id: 'prod-5',
    name: 'Fresh Carrots',
    description: 'Sweet and crunchy carrots, rich in beta-carotene. From our organic farm.',
    price: 40,
    unit: 'kg',
    category: 'vegetables',
    image: '🥕',
    stock: 200,
    farmerId: 'farmer-3',
    farmerName: 'Arun Patel',
    farmName: 'Patel Fresh Produce',
    isOrganic: true,
    rating: 4.9,
    reviews: 156,
    createdAt: '2025-06-05T00:00:00Z'
  },
  {
    id: 'prod-6',
    name: 'Red Onions',
    description: 'Pungent and flavorful red onions, a kitchen staple grown naturally.',
    price: 35,
    unit: 'kg',
    category: 'vegetables',
    image: '🧅',
    stock: 250,
    farmerId: 'farmer-1',
    farmerName: 'Rajesh Kumar',
    farmName: 'Green Valley Organics',
    isOrganic: false,
    rating: 4.4,
    reviews: 312,
    createdAt: '2025-06-06T00:00:00Z'
  },
  {
    id: 'prod-7',
    name: 'Fresh Broccoli',
    description: 'Nutrient-packed broccoli florets, perfect for healthy meals.',
    price: 80,
    unit: 'kg',
    category: 'vegetables',
    image: '🥦',
    stock: 60,
    farmerId: 'farmer-3',
    farmerName: 'Arun Patel',
    farmName: 'Patel Fresh Produce',
    isOrganic: true,
    rating: 4.7,
    reviews: 98,
    createdAt: '2025-06-07T00:00:00Z'
  },
  {
    id: 'prod-8',
    name: 'Sweet Corn',
    description: 'Golden sweet corn, freshly harvested. Great for grilling and soups.',
    price: 25,
    unit: 'piece',
    category: 'vegetables',
    image: '🌽',
    stock: 180,
    farmerId: 'farmer-2',
    farmerName: 'Lakshmi Devi',
    farmName: 'Sunrise Natural Farm',
    isOrganic: false,
    rating: 4.6,
    reviews: 145,
    createdAt: '2025-06-08T00:00:00Z'
  },
  {
    id: 'prod-9',
    name: 'Organic Cucumbers',
    description: 'Crisp, refreshing cucumbers grown organically. Perfect for salads.',
    price: 35,
    unit: 'kg',
    category: 'vegetables',
    image: '🥒',
    stock: 120,
    farmerId: 'farmer-1',
    farmerName: 'Rajesh Kumar',
    farmName: 'Green Valley Organics',
    isOrganic: true,
    rating: 4.5,
    reviews: 78,
    createdAt: '2025-06-09T00:00:00Z'
  },
  {
    id: 'prod-10',
    name: 'Fresh Green Peas',
    description: 'Tender, sweet green peas. Shelled and ready to cook.',
    price: 70,
    unit: 'kg',
    category: 'vegetables',
    image: '🫛',
    stock: 90,
    farmerId: 'farmer-3',
    farmerName: 'Arun Patel',
    farmName: 'Patel Fresh Produce',
    isOrganic: true,
    rating: 4.8,
    reviews: 112,
    createdAt: '2025-06-10T00:00:00Z'
  },
  {
    id: 'prod-11',
    name: 'Alphonso Mangoes',
    description: 'The king of fruits! Premium Alphonso mangoes, naturally ripened.',
    price: 350,
    unit: 'dozen',
    category: 'fruits',
    image: '🥭',
    stock: 40,
    farmerId: 'farmer-2',
    farmerName: 'Lakshmi Devi',
    farmName: 'Sunrise Natural Farm',
    isOrganic: true,
    rating: 4.9,
    reviews: 234,
    createdAt: '2025-06-11T00:00:00Z'
  },
  {
    id: 'prod-12',
    name: 'Fresh Strawberries',
    description: 'Sweet, juicy strawberries from our highland farm. Perfect for desserts.',
    price: 120,
    unit: 'kg',
    category: 'fruits',
    image: '🍓',
    stock: 50,
    farmerId: 'farmer-1',
    farmerName: 'Rajesh Kumar',
    farmName: 'Green Valley Organics',
    isOrganic: true,
    rating: 4.7,
    reviews: 167,
    createdAt: '2025-06-12T00:00:00Z'
  },
  {
    id: 'prod-13',
    name: 'Organic Basmati Rice',
    description: 'Long-grain aromatic basmati rice, aged to perfection.',
    price: 180,
    unit: 'kg',
    category: 'grains',
    image: '🍚',
    stock: 500,
    farmerId: 'farmer-3',
    farmerName: 'Arun Patel',
    farmName: 'Patel Fresh Produce',
    isOrganic: true,
    rating: 4.8,
    reviews: 289,
    createdAt: '2025-06-13T00:00:00Z'
  },
  {
    id: 'prod-14',
    name: 'Fresh Milk',
    description: 'Pure, farm-fresh cow milk. Delivered within hours of milking.',
    price: 65,
    unit: 'litre',
    category: 'dairy',
    image: '🥛',
    stock: 100,
    farmerId: 'farmer-2',
    farmerName: 'Lakshmi Devi',
    farmName: 'Sunrise Natural Farm',
    isOrganic: true,
    rating: 4.9,
    reviews: 456,
    createdAt: '2025-06-14T00:00:00Z'
  },
  {
    id: 'prod-15',
    name: 'Fresh Basil',
    description: 'Aromatic holy basil (tulsi) leaves, freshly picked from our herb garden.',
    price: 30,
    unit: 'bunch',
    category: 'herbs',
    image: '🌿',
    stock: 70,
    farmerId: 'farmer-1',
    farmerName: 'Rajesh Kumar',
    farmName: 'Green Valley Organics',
    isOrganic: true,
    rating: 4.6,
    reviews: 93,
    createdAt: '2025-06-15T00:00:00Z'
  },
  {
    id: 'prod-16',
    name: 'Fresh Garlic',
    description: 'Pungent, flavorful garlic bulbs. Essential for every kitchen.',
    price: 90,
    unit: 'kg',
    category: 'herbs',
    image: '🧄',
    stock: 130,
    farmerId: 'farmer-3',
    farmerName: 'Arun Patel',
    farmName: 'Patel Fresh Produce',
    isOrganic: false,
    rating: 4.5,
    reviews: 178,
    createdAt: '2025-06-16T00:00:00Z'
  },
  {
    id: 'prod-17',
    name: 'Green Chillies',
    description: 'Spicy green chillies, adds the perfect kick to any dish.',
    price: 40,
    unit: 'kg',
    category: 'vegetables',
    image: '🌶️',
    stock: 160,
    farmerId: 'farmer-2',
    farmerName: 'Lakshmi Devi',
    farmName: 'Sunrise Natural Farm',
    isOrganic: false,
    rating: 4.3,
    reviews: 201,
    createdAt: '2025-06-17T00:00:00Z'
  },
  {
    id: 'prod-18',
    name: 'Fresh Bananas',
    description: 'Naturally ripened bananas, rich in potassium and great taste.',
    price: 50,
    unit: 'dozen',
    category: 'fruits',
    image: '🍌',
    stock: 200,
    farmerId: 'farmer-1',
    farmerName: 'Rajesh Kumar',
    farmName: 'Green Valley Organics',
    isOrganic: false,
    rating: 4.4,
    reviews: 334,
    createdAt: '2025-06-18T00:00:00Z'
  },
  {
    id: 'prod-19',
    name: 'Organic Wheat Flour',
    description: 'Stone-ground organic wheat flour, perfect for chapatis and bread.',
    price: 55,
    unit: 'kg',
    category: 'grains',
    image: '🌾',
    stock: 400,
    farmerId: 'farmer-3',
    farmerName: 'Arun Patel',
    farmName: 'Patel Fresh Produce',
    isOrganic: true,
    rating: 4.7,
    reviews: 245,
    createdAt: '2025-06-19T00:00:00Z'
  },
  {
    id: 'prod-20',
    name: 'Fresh Lemons',
    description: 'Tangy, juicy lemons perfect for drinks, cooking, and garnishing.',
    price: 45,
    unit: 'kg',
    category: 'fruits',
    image: '🍋',
    stock: 140,
    farmerId: 'farmer-2',
    farmerName: 'Lakshmi Devi',
    farmName: 'Sunrise Natural Farm',
    isOrganic: true,
    rating: 4.6,
    reviews: 189,
    createdAt: '2025-06-20T00:00:00Z'
  }
];

// Sample orders
export const ORDERS: Order[] = [
  {
    id: 'order-1',
    customerId: 'customer-1',
    customerName: 'Priya Sharma',
    items: [
      { productId: 'prod-1', productName: 'Fresh Organic Tomatoes', quantity: 3, price: 45, image: '🍅' },
      { productId: 'prod-5', productName: 'Fresh Carrots', quantity: 2, price: 40, image: '🥕' },
    ],
    totalAmount: 215,
    status: 'delivered',
    paymentStatus: 'completed',
    paymentMethod: 'card',
    shippingAddress: '42, MG Road, Bangalore',
    createdAt: '2025-07-01T10:30:00Z'
  },
  {
    id: 'order-2',
    customerId: 'customer-2',
    customerName: 'Vikram Singh',
    items: [
      { productId: 'prod-11', productName: 'Alphonso Mangoes', quantity: 1, price: 350, image: '🥭' },
      { productId: 'prod-14', productName: 'Fresh Milk', quantity: 2, price: 65, image: '🥛' },
    ],
    totalAmount: 480,
    status: 'shipped',
    paymentStatus: 'completed',
    paymentMethod: 'upi',
    shippingAddress: '15, Park Street, Delhi',
    createdAt: '2025-07-05T14:20:00Z'
  },
  {
    id: 'order-3',
    customerId: 'customer-1',
    customerName: 'Priya Sharma',
    items: [
      { productId: 'prod-7', productName: 'Fresh Broccoli', quantity: 1, price: 80, image: '🥦' },
      { productId: 'prod-9', productName: 'Organic Cucumbers', quantity: 2, price: 35, image: '🥒' },
      { productId: 'prod-15', productName: 'Fresh Basil', quantity: 3, price: 30, image: '🌿' },
    ],
    totalAmount: 240,
    status: 'confirmed',
    paymentStatus: 'completed',
    paymentMethod: 'card',
    shippingAddress: '42, MG Road, Bangalore',
    createdAt: '2025-07-10T09:15:00Z'
  },
  {
    id: 'order-4',
    customerId: 'customer-2',
    customerName: 'Vikram Singh',
    items: [
      { productId: 'prod-13', productName: 'Organic Basmati Rice', quantity: 5, price: 180, image: '🍚' },
    ],
    totalAmount: 900,
    status: 'pending',
    paymentStatus: 'completed',
    paymentMethod: 'card',
    shippingAddress: '15, Park Street, Delhi',
    createdAt: '2025-07-15T16:45:00Z'
  }
];

// Helper to get data from localStorage (client-side) or defaults
export function getUsers(): User[] {
  if (typeof window === 'undefined') return USERS;
  const stored = localStorage.getItem('farmdirect_users');
  return stored ? JSON.parse(stored) : USERS;
}

export function getProducts(): Product[] {
  if (typeof window === 'undefined') return PRODUCTS;
  const stored = localStorage.getItem('farmdirect_products');
  return stored ? JSON.parse(stored) : PRODUCTS;
}

export function getOrders(): Order[] {
  if (typeof window === 'undefined') return ORDERS;
  const stored = localStorage.getItem('farmdirect_orders');
  return stored ? JSON.parse(stored) : ORDERS;
}

export function saveUsers(users: User[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('farmdirect_users', JSON.stringify(users));
  }
}

export function saveProducts(products: Product[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('farmdirect_products', JSON.stringify(products));
  }
}

export function saveOrders(orders: Order[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('farmdirect_orders', JSON.stringify(orders));
  }
}
