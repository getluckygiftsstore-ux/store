import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token

    // Redirect non-admin users away from /admin
    if (req.nextUrl.pathname.startsWith("/admin")) {
      if (token?.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized({ req, token }) {
        const { pathname } = req.nextUrl

        // Public routes — always allowed
        const publicPaths = [
          "/", "/shop", "/product", "/categories", "/about",
          "/contact", "/faq", "/privacy", "/terms",
          "/login", "/register", "/forgot-password", "/api/auth",
        ]
        if (publicPaths.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
          return true
        }

        // Protected routes — must be logged in
        if (!token) return false

        // Admin routes — must be ADMIN
        if (pathname.startsWith("/admin")) {
          return token.role === "ADMIN"
        }

        return true
      },
    },
  }
)

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/checkout",
    "/wishlist",
    "/order-success",
  ],
}
