"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles, TrendingUp, Star, Clock, Zap, Gift, ChevronRight, Shield, Truck } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/sections/product-card"
import { CategoryCard } from "@/components/sections/category-card"
import { TestimonialCard } from "@/components/sections/testimonial-card"

// Demo data
const featuredProducts = [
  {
    id: "1",
    name: "Rolex Submariner Gold",
    slug: "rolex-submariner-gold",
    description: "Luxury automatic watch with 18k gold case",
    price: 45000,
    comparePrice: 52000,
    images: ["/images/products/rolex-1.jpg"],
    category: { id: "c1", name: "Lucky Luxury", slug: "lucky-luxury", description: "", image: "", subcategories: [], productCount: 0 },
    subcategory: "Rolex",
    stock: 3,
    rating: 4.9,
    reviewCount: 128,
    features: ["18K Gold", "Automatic", "Water Resistant"],
    specifications: {},
    isFeatured: true,
    isNew: false,
    isBestseller: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "iPhone 15 Pro Max",
    slug: "iphone-15-pro-max",
    description: "Latest flagship smartphone with titanium design",
    price: 1299,
    comparePrice: 1399,
    images: ["/images/products/iphone-1.jpg"],
    category: { id: "c2", name: "Lucky Tech", slug: "lucky-tech", description: "", image: "", subcategories: [], productCount: 0 },
    subcategory: "Tech",
    stock: 15,
    rating: 4.8,
    reviewCount: 342,
    features: ["Titanium", "A17 Pro", "5G"],
    specifications: {},
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    name: "LuckyCash 1M Prize",
    slug: "luckycash-1m",
    description: "Win $1,000,000 cash prize instantly",
    price: 100,
    comparePrice: 150,
    images: ["/images/products/cash-1m.jpg"],
    category: { id: "c3", name: "LuckyCash", slug: "luckycash", description: "", image: "", subcategories: [], productCount: 0 },
    subcategory: "1M",
    stock: 100,
    rating: 4.7,
    reviewCount: 89,
    features: ["Instant Win", "$1M Prize", "Secure"],
    specifications: {},
    isFeatured: true,
    isNew: false,
    isBestseller: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "4",
    name: "Range Rover Sport",
    slug: "range-rover-sport",
    description: "Luxury SUV with premium features",
    price: 95000,
    comparePrice: 105000,
    images: ["/images/products/range-1.jpg"],
    category: { id: "c1", name: "Lucky Luxury", slug: "lucky-luxury", description: "", image: "", subcategories: [], productCount: 0 },
    subcategory: "Range",
    stock: 2,
    rating: 4.9,
    reviewCount: 56,
    features: ["V8 Engine", "Luxury Interior", "4WD"],
    specifications: {},
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const categories = [
  {
    id: "c1",
    name: "LuckyCash",
    slug: "luckycash",
    description: "Win big cash prizes",
    image: "/images/categories/cash.jpg",
    icon: Gift,
    color: "from-luxury-gold-600 to-luxury-gold-400",
  },
  {
    id: "c2",
    name: "Lucky Luxury",
    slug: "lucky-luxury",
    description: "Premium luxury items",
    image: "/images/categories/luxury.jpg",
    icon: Star,
    color: "from-luxury-blue-600 to-luxury-blue-400",
  },
  {
    id: "c3",
    name: "Lucky Tech",
    slug: "lucky-tech",
    description: "Cutting-edge technology",
    image: "/images/categories/tech.jpg",
    icon: Zap,
    color: "from-purple-600 to-purple-400",
  },
]

const testimonials = [
  {
    id: "1",
    name: "Ahmed Hassan",
    avatar: "/images/avatars/avatar-1.jpg",
    rating: 5,
    comment: "Won a Rolex from LuckyStore! The experience was incredible. Fast delivery and amazing quality.",
    product: "Rolex Submariner",
    date: "2024-01-15",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    avatar: "/images/avatars/avatar-2.jpg",
    rating: 5,
    comment: "The best luxury shopping experience online. Premium products, secure payments, and excellent support.",
    product: "iPhone 15 Pro",
    date: "2024-02-20",
  },
  {
    id: "3",
    name: "Mohammed Ali",
    avatar: "/images/avatars/avatar-3.jpg",
    rating: 5,
    comment: "Won $50,000 from LuckyCash! Couldn't believe it. This platform is legit and trustworthy.",
    product: "LuckyCash 50K",
    date: "2024-03-10",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-blue-950 via-luxury-blue-900 to-luxury-blue-950" />
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-luxury-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-luxury-blue-500/10 rounded-full blur-3xl" />

        <div className="luxury-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-300 text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Premium Luxury Collection 2024</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
                <span className="text-foreground">Discover</span>
                <br />
                <span className="luxury-gradient-text">Luxury & Fortune</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Experience the ultimate luxury shopping destination. Premium products, exclusive prizes, and life-changing opportunities await you.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/shop" className="luxury-button inline-flex items-center gap-2">
                  Explore Collection
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/categories" className="luxury-outline-button inline-flex items-center gap-2">
                  View Categories
                </Link>
              </div>

              <div className="flex items-center gap-8 mt-12">
                <div>
                  <p className="text-3xl font-bold text-luxury-gold-400">50K+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
                <div className="w-px h-12 bg-luxury-blue-800" />
                <div>
                  <p className="text-3xl font-bold text-luxury-gold-400">$2M+</p>
                  <p className="text-sm text-muted-foreground">Prizes Won</p>
                </div>
                <div className="w-px h-12 bg-luxury-blue-800" />
                <div>
                  <p className="text-3xl font-bold text-luxury-gold-400">500+</p>
                  <p className="text-sm text-muted-foreground">Premium Products</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold-500/20 to-luxury-blue-500/20 rounded-3xl" />
                <div className="absolute inset-4 bg-luxury-blue-950/80 backdrop-blur-xl rounded-2xl border border-luxury-gold-500/20 p-8">
                  <div className="grid grid-cols-2 gap-4 h-full">
                    <div className="space-y-4">
                      <div className="h-32 bg-gradient-to-br from-luxury-gold-500/20 to-luxury-gold-600/10 rounded-xl border border-luxury-gold-500/20 flex items-center justify-center">
                        <Gift className="w-12 h-12 text-luxury-gold-400" />
                      </div>
                      <div className="h-48 bg-gradient-to-br from-luxury-blue-500/20 to-luxury-blue-600/10 rounded-xl border border-luxury-blue-500/20 flex items-center justify-center">
                        <Star className="w-12 h-12 text-luxury-blue-400" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-48 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-xl border border-purple-500/20 flex items-center justify-center">
                        <Zap className="w-12 h-12 text-purple-400" />
                      </div>
                      <div className="h-32 bg-gradient-to-br from-luxury-gold-500/20 to-luxury-gold-600/10 rounded-xl border border-luxury-gold-500/20 flex items-center justify-center">
                        <TrendingUp className="w-12 h-12 text-luxury-gold-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="luxury-section">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Browse by <span className="luxury-gradient-text">Category</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our curated collections designed for the discerning individual
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="luxury-section bg-luxury-blue-950/50">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                Featured <span className="luxury-gradient-text">Products</span>
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Handpicked luxury items and exclusive prizes available now
              </p>
            </div>
            <Link href="/shop" className="luxury-outline-button inline-flex items-center gap-2 self-start md:self-auto">
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="luxury-section">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Why Choose <span className="luxury-gradient-text">LuckyStore</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide an unparalleled luxury shopping experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Secure Payments", desc: "Bank-level encryption for all transactions" },
              { icon: Truck, title: "Fast Delivery", desc: "Express shipping worldwide within 3-5 days" },
              { icon: Clock, title: "24/7 Support", desc: "Dedicated premium customer service team" },
              { icon: Sparkles, title: "Authentic Products", desc: "100% genuine luxury items guaranteed" },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="luxury-card p-8 text-center group hover:scale-[1.02] transition-transform"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-luxury-gold-500/20 to-luxury-gold-600/10 border border-luxury-gold-500/20 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-luxury-gold-500/20 transition-shadow">
                  <feature.icon className="w-8 h-8 text-luxury-gold-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="luxury-section bg-luxury-blue-950/50">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Customer <span className="luxury-gradient-text">Stories</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from our satisfied customers who won big
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-blue-900 to-luxury-blue-950" />
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-luxury-gold-500/5 rounded-full blur-3xl" />

        <div className="luxury-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Ready to <span className="luxury-gradient-text">Win Big?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of winners who have transformed their lives with LuckyStore. Your next luxury prize is just a click away.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/shop" className="luxury-button inline-flex items-center gap-2 text-lg px-10 py-4">
                Start Shopping Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
