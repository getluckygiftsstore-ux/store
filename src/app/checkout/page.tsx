"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { CreditCard, ArrowLeft, Lock } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { useCartStore } from "@/store/cart"
import { useCurrencyStore } from "@/store/currency"
import { formatPrice } from "@/lib/utils"
import toast from "react-hot-toast"

const paymentMethods = [
  { id: "card", name: "Credit / Debit Card", description: "Visa, Mastercard, Amex" },
  { id: "paypal", name: "PayPal", description: "Fast and secure PayPal checkout" },
  { id: "crypto", name: "Cryptocurrency", description: "Bitcoin, Ethereum, USDT" },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const { cart, clearCart } = useCartStore()
  const currency = useCurrencyStore((state) => state.currency)
  const [selectedPayment, setSelectedPayment] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: session?.user?.email || "",
    phone: "", address1: "", address2: "", city: "", state: "", zip: "", country: "",
    cardNumber: "", cardExpiry: "", cardCvc: "", cardName: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!session) {
      toast.error("Please sign in to complete your order")
      router.push("/login")
      return
    }
    setIsProcessing(true)

    try {
      // Create order via API
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: {
            create: cart.items.map((item) => ({
              productId: item.product.id,
              productName: item.product.name,
              productImage: item.product.images[0] || "",
              price: item.product.price,
              quantity: item.quantity,
              total: item.product.price * item.quantity,
            })),
          },
          paymentMethod: selectedPayment,
          shippingAddress: {
            firstName: formData.firstName, lastName: formData.lastName,
            email: formData.email, phone: formData.phone,
            address1: formData.address1, address2: formData.address2,
            city: formData.city, state: formData.state,
            zip: formData.zip, country: formData.country,
          },
          billingAddress: {
            firstName: formData.firstName, lastName: formData.lastName,
            email: formData.email, phone: formData.phone,
            address1: formData.address1, city: formData.city,
            state: formData.state, zip: formData.zip, country: formData.country,
          },
          subtotal: cart.subtotal,
          tax: cart.tax,
          shipping: cart.shipping,
          discount: cart.discount,
          total: cart.total,
          currency,
        }),
      })

      if (!res.ok) throw new Error("Order failed")

      clearCart()
      toast.success("Order placed successfully!")
      router.push("/order-success")
    } catch {
      setIsProcessing(false)
      toast.error("Failed to place order. Please try again.")
    }
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="luxury-container py-20 text-center">
          <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
          <Link href="/shop" className="luxury-button inline-flex items-center gap-2">Continue Shopping</Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="luxury-container py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link href="/cart" className="inline-flex items-center gap-2 text-muted-foreground hover:text-luxury-gold-300 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
            Secure <span className="luxury-gradient-text">Checkout</span>
          </h1>
        </motion.div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Contact */}
            <div className="luxury-card p-6">
              <h2 className="text-xl font-semibold mb-6">Contact Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <input name="firstName" placeholder="First Name" required value={formData.firstName} onChange={handleInputChange} className="luxury-input" />
                <input name="lastName" placeholder="Last Name" required value={formData.lastName} onChange={handleInputChange} className="luxury-input" />
                <input name="email" type="email" placeholder="Email" required value={formData.email} onChange={handleInputChange} className="luxury-input" />
                <input name="phone" type="tel" placeholder="Phone" required value={formData.phone} onChange={handleInputChange} className="luxury-input" />
              </div>
            </div>

            {/* Shipping */}
            <div className="luxury-card p-6">
              <h2 className="text-xl font-semibold mb-6">Shipping Address</h2>
              <div className="space-y-4">
                <input name="address1" placeholder="Address Line 1" required value={formData.address1} onChange={handleInputChange} className="luxury-input w-full" />
                <input name="address2" placeholder="Address Line 2 (optional)" value={formData.address2} onChange={handleInputChange} className="luxury-input w-full" />
                <div className="grid md:grid-cols-2 gap-4">
                  <input name="city" placeholder="City" required value={formData.city} onChange={handleInputChange} className="luxury-input" />
                  <input name="state" placeholder="State / Province" required value={formData.state} onChange={handleInputChange} className="luxury-input" />
                  <input name="zip" placeholder="ZIP / Postal Code" required value={formData.zip} onChange={handleInputChange} className="luxury-input" />
                  <input name="country" placeholder="Country" required value={formData.country} onChange={handleInputChange} className="luxury-input" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="luxury-card p-6">
              <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
              <div className="space-y-3 mb-6">
                {paymentMethods.map((method) => (
                  <label key={method.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedPayment === method.id
                        ? "border-luxury-gold-500/50 bg-luxury-gold-500/5"
                        : "border-luxury-blue-800/30 hover:border-luxury-blue-700/50"
                    }`}>
                    <input type="radio" name="payment" value={method.id} checked={selectedPayment === method.id}
                      onChange={(e) => setSelectedPayment(e.target.value)} className="text-luxury-gold-400" />
                    <CreditCard className="w-5 h-5 text-luxury-gold-400 flex-shrink-0" />
                    <div>
                      <p className="font-medium">{method.name}</p>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                    </div>
                  </label>
                ))}
              </div>

              {selectedPayment === "card" && (
                <div className="space-y-4">
                  <input name="cardNumber" placeholder="Card Number" value={formData.cardNumber} onChange={handleInputChange} className="luxury-input w-full" maxLength={19} />
                  <div className="grid grid-cols-2 gap-4">
                    <input name="cardExpiry" placeholder="MM / YY" value={formData.cardExpiry} onChange={handleInputChange} className="luxury-input" maxLength={5} />
                    <input name="cardCvc" placeholder="CVC" value={formData.cardCvc} onChange={handleInputChange} className="luxury-input" maxLength={4} />
                  </div>
                  <input name="cardName" placeholder="Name on Card" value={formData.cardName} onChange={handleInputChange} className="luxury-input w-full" />
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="luxury-card p-6 sticky top-24">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.product.name} × {item.quantity}</span>
                    <span>{formatPrice(item.product.price * item.quantity, currency)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-luxury-blue-800/30 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span><span>{formatPrice(cart.subtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (5%)</span><span>{formatPrice(cart.tax, currency)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{cart.shipping === 0 ? "Free" : formatPrice(cart.shipping, currency)}</span>
                </div>
                {cart.discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount</span><span>-{formatPrice(cart.discount, currency)}</span>
                  </div>
                )}
              </div>
              <div className="border-t border-luxury-blue-800/30 mt-4 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span><span className="luxury-gradient-text">{formatPrice(cart.total, currency)}</span>
              </div>

              <button type="submit" disabled={isProcessing}
                className="luxury-button w-full justify-center flex items-center gap-2 mt-6 disabled:opacity-50">
                {isProcessing
                  ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <><Lock className="w-5 h-5" /><span>Place Order</span></>
                }
              </button>
              <p className="text-xs text-muted-foreground text-center mt-3 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Secured with SSL encryption
              </p>
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  )
}
