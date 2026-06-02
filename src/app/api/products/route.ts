import { NextResponse } from "next/server"

const demoProducts = [
  {
    id: "1", name: "Rolex Submariner Gold", slug: "rolex-submariner-gold",
    description: "Luxury automatic watch with 18k gold case", price: 45000, comparePrice: 52000,
    images: ["/images/products/rolex-1.jpg"],
    category: { id: "c1", name: "Lucky Luxury", slug: "lucky-luxury" },
    subcategory: "Rolex", stock: 3, rating: 4.9, reviewCount: 128,
    features: ["18K Gold", "Automatic", "Water Resistant"],
    isFeatured: true, isNew: false, isBestseller: true,
  },
  {
    id: "2", name: "iPhone 15 Pro Max", slug: "iphone-15-pro-max",
    description: "Latest flagship smartphone", price: 1299, comparePrice: 1399,
    images: ["/images/products/iphone-1.jpg"],
    category: { id: "c2", name: "Lucky Tech", slug: "lucky-tech" },
    subcategory: "Tech", stock: 15, rating: 4.8, reviewCount: 342,
    features: ["Titanium", "A17 Pro", "5G"],
    isFeatured: true, isNew: true, isBestseller: false,
  },
  {
    id: "3", name: "LuckyCash 1M Prize", slug: "luckycash-1m",
    description: "Win $1,000,000 cash prize", price: 100, comparePrice: 150,
    images: ["/images/products/cash-1m.jpg"],
    category: { id: "c3", name: "LuckyCash", slug: "luckycash" },
    subcategory: "1M", stock: 100, rating: 4.7, reviewCount: 89,
    features: ["Instant Win", "$1M Prize", "Secure"],
    isFeatured: true, isNew: false, isBestseller: true,
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const search = searchParams.get("search")

  let products = demoProducts

  if (category) {
    products = products.filter(p => p.category.slug === category)
  }

  if (search) {
    products = products.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    )
  }

  return NextResponse.json(products)
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ ...body, id: Date.now().toString() }, { status: 201 })
}
