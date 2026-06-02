"use client"

import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

interface TestimonialCardProps {
  testimonial: {
    id: string
    name: string
    avatar: string
    rating: number
    comment: string
    product: string
    date: string
  }
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="luxury-card p-8 relative">
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-luxury-gold-500/10 flex items-center justify-center">
        <Quote className="w-5 h-5 text-luxury-gold-400" />
      </div>

      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-4 h-4",
              i < testimonial.rating
                ? "text-luxury-gold-400 fill-luxury-gold-400"
                : "text-luxury-blue-800"
            )}
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-foreground/90 mb-6 leading-relaxed">
        "{testimonial.comment}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-luxury-gold-500/30">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
          <p className="text-xs text-muted-foreground">
            Won: {testimonial.product}
          </p>
        </div>
      </div>
    </div>
  )
}
