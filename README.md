# LuckyStore Shope — Premium Luxury E-Commerce

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js (Credentials)
- **State**: Zustand (cart, wishlist, currency)
- **Payments**: Stripe, PayPal, Crypto
- **UI**: Tailwind CSS, Radix UI, Framer Motion

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env — fill in DATABASE_URL, NEXTAUTH_SECRET (required), and payment keys
# Generate NEXTAUTH_SECRET with: openssl rand -base64 32
```

### 3. Setup database
```bash
npx prisma migrate dev --name init
npm run db:seed
```

### 4. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Default Accounts (after seed)
| Role  | Email              | Password  |
|-------|--------------------|-----------|
| Admin | ahazatb@gmail.com  | admin123  |
| User  | user@example.com   | user123   |

## Project Structure
```
app/
  api/
    auth/
      [...nextauth]/   ← NextAuth handler
      register/        ← Registration API
    products/          ← Products CRUD
    categories/        ← Categories
    orders/            ← Orders (auth required)
    payments/          ← Stripe payment intent
  login/               ← Login page
  register/            ← Register page
  shop/                ← Product listing
  product/[id]/        ← Product detail
  cart/                ← Shopping cart
  checkout/            ← Checkout (auth required)
  dashboard/           ← User dashboard (auth required)
  admin/               ← Admin panel (ADMIN role required)
  categories/          ← Categories browse
components/
  layout/              ← Navbar, Footer
  sections/            ← ProductCard, CategoryCard, TestimonialCard
  providers.tsx        ← SessionProvider wrapper
lib/
  prisma.ts            ← Prisma client singleton
  utils.ts             ← Helpers (formatPrice, cn, etc.)
store/
  cart.ts              ← Zustand cart store
  wishlist.ts          ← Zustand wishlist store
  currency.ts          ← Zustand currency store
types/
  index.ts             ← TypeScript interfaces
prisma/
  schema.prisma        ← Database schema
  seed.ts              ← Seed data
middleware.ts          ← Route protection (NextAuth)
```

## Fixed Issues
- ✅ Login/Register pages now use real NextAuth authentication
- ✅ Registration API route created (`/api/auth/register`)
- ✅ `providers.tsx` now wraps app with `SessionProvider`
- ✅ `next.config.mjs` removed broken `i18n` config (incompatible with App Router)
- ✅ `middleware.ts` cleaned up route protection logic
- ✅ Dashboard uses real session data (no hardcoded user)
- ✅ Admin panel verifies ADMIN role from session
- ✅ Checkout calls real `/api/orders` endpoint
- ✅ Orders/Payments API routes now pass `authOptions` to `getServerSession`
- ✅ Removed empty `[locale]` directories causing routing conflicts
