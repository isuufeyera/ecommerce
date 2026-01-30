import { ObjectId } from "mongodb"

export type UserRole = "customer" | "seller" | "admin"

export interface User {
  _id?: ObjectId
  name: string
  email: string
  password: string
  role: UserRole
  avatar?: string
  phone?: string
  address?: Address
  createdAt: Date
  updatedAt: Date
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface Product {
  _id?: ObjectId
  name: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  stock: number
  sellerId: ObjectId
  sellerName: string
  rating: number
  reviewCount: number
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  quantity: number
}

export interface Order {
  _id?: ObjectId
  userId: ObjectId
  items: OrderItem[]
  total: number
  status: OrderStatus
  shippingAddress: Address
  paymentMethod: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  productId: ObjectId
  name: string
  price: number
  quantity: number
  image: string
  sellerId: ObjectId
}

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled"

export interface Category {
  _id?: ObjectId
  name: string
  slug: string
  image: string
  productCount: number
}

export interface Review {
  _id?: ObjectId
  productId: ObjectId
  userId: ObjectId
  userName: string
  rating: number
  comment: string
  createdAt: Date
}
