export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  category: Category
  subcategory: string
  stock: number
  rating: number
  reviewCount: number
  features: string[]
  specifications: Record<string, string>
  isFeatured: boolean
  isNew: boolean
  isBestseller: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  subcategories: Subcategory[]
  productCount: number
}

export interface Subcategory {
  id: string
  name: string
  slug: string
  categoryId: string
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  selectedOptions?: Record<string, string>
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  couponCode?: string
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: OrderItem[]
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: string
  shippingAddress: Address
  billingAddress: Address
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  currency: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productImage: string
  price: number
  quantity: number
  total: number
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface Address {
  firstName: string
  lastName: string
  email: string
  phone: string
  address1: string
  address2?: string
  city: string
  state: string
  zip: string
  country: string
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'user' | 'admin'
  emailVerified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  comment: string
  helpful: number
  createdAt: Date
}

export interface WishlistItem {
  id: string
  product: Product
  addedAt: Date
}

export interface Coupon {
  id: string
  code: string
  type: 'percentage' | 'fixed'
  value: number
  minOrder?: number
  maxDiscount?: number
  expiryDate: Date
  usageLimit?: number
  usageCount: number
  isActive: boolean
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  image: string
  link: string
  position: 'hero' | 'promo' | 'category'
  isActive: boolean
  order: number
}

export interface SiteSettings {
  siteName: string
  logo: string
  favicon: string
  primaryColor: string
  secondaryColor: string
  contactEmail: string
  contactPhone: string
  address: string
  socialLinks: Record<string, string>
  seoTitle: string
  seoDescription: string
  seoKeywords: string
}

export interface PaymentMethod {
  id: string
  name: string
  type: 'paypal' | 'stripe' | 'crypto'
  isActive: boolean
  config: Record<string, string>
}

export interface CryptoWallet {
  id: string
  currency: string
  address: string
  network: string
  isActive: boolean
}

export interface AnalyticsData {
  totalSales: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  revenueThisMonth: number
  revenueLastMonth: number
  ordersThisMonth: number
  ordersLastMonth: number
  topProducts: { product: Product; sales: number }[]
  salesChart: { date: string; revenue: number; orders: number }[]
  categoryChart: { category: string; sales: number }[]
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'order' | 'system' | 'promo'
  isRead: boolean
  createdAt: Date
}
