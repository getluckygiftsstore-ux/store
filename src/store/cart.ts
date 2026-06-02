"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Cart, CartItem, Product } from '@/types'

interface CartStore {
  cart: Cart
  currency: string
  addItem: (product: Product, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  setCurrency: (currency: string) => void
  getItemCount: () => number
}

const initialCart: Cart = {
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  discount: 0,
  total: 0,
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: initialCart,
      currency: 'USD',

      addItem: (product, quantity = 1) => {
        const { cart } = get()
        const existingItem = cart.items.find(item => item.product.id === product.id)

        let newItems: CartItem[]
        if (existingItem) {
          newItems = cart.items.map(item =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        } else {
          newItems = [...cart.items, { id: crypto.randomUUID(), product, quantity }]
        }

        const subtotal = newItems.reduce((sum, item) => 
          sum + (item.product.price * item.quantity), 0
        )
        const tax = subtotal * 0.05
        const shipping = subtotal > 500 ? 0 : 25
        const discount = cart.discount
        const total = subtotal + tax + shipping - discount

        set({ cart: { ...cart, items: newItems, subtotal, tax, shipping, total } })
      },

      removeItem: (itemId) => {
        const { cart } = get()
        const newItems = cart.items.filter(item => item.id !== itemId)

        const subtotal = newItems.reduce((sum, item) => 
          sum + (item.product.price * item.quantity), 0
        )
        const tax = subtotal * 0.05
        const shipping = subtotal > 500 ? 0 : 25
        const discount = cart.discount
        const total = subtotal + tax + shipping - discount

        set({ cart: { ...cart, items: newItems, subtotal, tax, shipping, total } })
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity < 1) return
        const { cart } = get()
        const newItems = cart.items.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        )

        const subtotal = newItems.reduce((sum, item) => 
          sum + (item.product.price * item.quantity), 0
        )
        const tax = subtotal * 0.05
        const shipping = subtotal > 500 ? 0 : 25
        const discount = cart.discount
        const total = subtotal + tax + shipping - discount

        set({ cart: { ...cart, items: newItems, subtotal, tax, shipping, total } })
      },

      clearCart: () => set({ cart: initialCart }),

      applyCoupon: (code, discount) => {
        const { cart } = get()
        const total = cart.subtotal + cart.tax + cart.shipping - discount
        set({ cart: { ...cart, couponCode: code, discount, total } })
      },

      removeCoupon: () => {
        const { cart } = get()
        const total = cart.subtotal + cart.tax + cart.shipping
        set({ cart: { ...cart, couponCode: undefined, discount: 0, total } })
      },

      setCurrency: (currency) => set({ currency }),

      getItemCount: () => {
        return get().cart.items.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: 'luckystore-cart',
    }
  )
)
