"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from '@/types'

interface WishlistStore {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  toggleItem: (product: Product) => void
  isInWishlist: (productId: string) => boolean
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const { items } = get()
        if (!items.find(item => item.id === product.id)) {
          set({ items: [...items, product] })
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter(item => item.id !== productId) })
      },

      toggleItem: (product) => {
        const { items } = get()
        const exists = items.find(item => item.id === product.id)
        if (exists) {
          set({ items: items.filter(item => item.id !== product.id) })
        } else {
          set({ items: [...items, product] })
        }
      },

      isInWishlist: (productId) => {
        return get().items.some(item => item.id === productId)
      },

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'luckystore-wishlist',
    }
  )
)
