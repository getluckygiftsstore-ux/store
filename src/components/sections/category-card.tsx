"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CategoryCardProps {
  category: {
    id: string
    name: string
    slug: string
    description: string
    image: string
    icon: React.ElementType
    color: string
  }
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = category.icon

  return (
    <Link href={`/categories/${category.slug}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
      >
        {/* Background Gradient */}
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", category.color)} />

        {/* Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />

        {/* Content */}
        <div className="absolute inset-0 p-8 flex flex-col justify-between">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
            <Icon className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
            <p className="text-white/80 text-sm mb-4">{category.description}</p>
            <div className="flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-3 transition-all">
              Explore Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Hover Glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/30 to-transparent" />
      </motion.div>
    </Link>
  )
}
