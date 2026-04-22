<p align="center">
  <span style="font-size: 48px">🌱</span>
</p>

<h1 align="center">FarmDirect</h1>

<p align="center">
  <strong>Farm Fresh, Delivered Direct</strong><br/>
  A modern farmer-to-customer marketplace eliminating middlemen and ensuring fair profits for farmers.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-blue?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178c6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-ff69b4?logo=framer" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License" />
</p>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Pages & Routes](#-pages--routes)
- [Demo Credentials](#-demo-credentials)
- [Design System](#-design-system)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌿 About

**FarmDirect** is a visually stunning, full-stack web application that connects farmers directly with customers. The platform eliminates middlemen from the supply chain, ensuring farmers receive fair prices for their produce while customers get farm-fresh products at competitive rates.

The application supports three user roles — **Farmers**, **Customers**, and **Admins** — each with dedicated dashboards, analytics, and management tools.

### The Problem

Traditional agricultural supply chains involve multiple intermediaries, causing:
- Farmers receive only **20–30%** of the final retail price
- Consumers pay inflated prices for produce
- Fresh produce degrades through extended supply chains

### The Solution

FarmDirect provides a direct marketplace where:
- Farmers earn **80%+** of the sale price
- Customers access fresh produce at fair prices
- Orders are harvested and delivered within 24 hours

---

## ✨ Features

### 🛒 Customer Experience
- **Product Marketplace** — Browse 20+ products across 5 categories (Vegetables, Fruits, Grains, Dairy, Herbs)
- **Advanced Filtering** — Filter by category, organic certification, and price range
- **Smart Search** — Search products by name or farm
- **Product Detail Modal** — View descriptions, ratings, farmer info, and reviews
- **Shopping Cart** — Animated add/remove with real-time price calculation
- **Multi-Step Checkout** — Address → Payment → Processing → Confirmation
- **Simulated Payment** — Realistic card/UPI/net banking UI with processing animations

### 👨‍🌾 Farmer Module
- **Analytics Dashboard** — Revenue trends, order charts, and performance stats
- **Product Management** — Full CRUD (Create, Read, Update, Delete) for produce listings
- **Order Management** — Track and update order status (Pending → Confirmed → Shipped → Delivered)
- **Stock Monitoring** — Visual badges for stock levels (In Stock / Low / Critical)

### 🛡️ Admin Module
- **Platform Analytics** — Total users, orders, revenue with growth indicators
- **Visual Charts** — Revenue trends (Line), user distribution (Pie), orders by category (Bar)
- **User Management** — Search, filter, and activate/deactivate user accounts
- **Activity Feed** — Real-time platform activity monitoring

### 🎨 Design & UX
- **Premium UI** — Nature-inspired design with green and earthy tones
- **Dark Mode** — Toggle between light and dark themes
- **Glassmorphism** — Frosted glass cards and navigation
- **Smooth Animations** — Page transitions, hover effects, and micro-interactions (Framer Motion)
- **Responsive Layout** — Optimized for mobile (375px), tablet (768px), and desktop (1440px+)
- **Toast Notifications** — Instant feedback for all user actions
- **Loading States** — Skeleton loaders and processing animations

---

## 🛠 Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | [Next.js](https://nextjs.org/) (App Router) | 16.2.4 |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | 5.x |
| **UI Library** | [React](https://react.dev/) | 19.2.4 |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | 4.x |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | 12.x |
| **Charts** | [Recharts](https://recharts.org/) | 3.8.x |
| **Icons** | [Lucide React](https://lucide.dev/) | 1.8.x |
| **Notifications** | [React Hot Toast](https://react-hot-toast.com/) | 2.6.x |
| **State** | React Context API + localStorage | — |
| **Fonts** | [Inter](https://fonts.google.com/specimen/Inter) + [Outfit](https://fonts.google.com/specimen/Outfit) | Google Fonts |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **18.0+**
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/) or [pnpm](https://pnpm.io/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/order-from-form.git
   cd order-from-form
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code quality |

---

## 📁 Project Structure

```
order-from-form/
├── public/                     # Static assets
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── globals.css         # Design system & global styles
│   │   ├── layout.tsx          # Root layout with providers & fonts
│   │   ├── page.tsx            # Landing page
│   │   ├── auth/
│   │   │   └── page.tsx        # Login / Signup
│   │   ├── shop/
│   │   │   └── page.tsx        # Product marketplace
│   │   ├── cart/
│   │   │   └── page.tsx        # Shopping cart
│   │   ├── checkout/
│   │   │   └── page.tsx        # Checkout & simulated payment
│   │   ├── farmer/
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx    # Farmer analytics dashboard
│   │   │   ├── products/
│   │   │   │   └── page.tsx    # Product management (CRUD)
│   │   │   └── orders/
│   │   │       └── page.tsx    # Order management
│   │   └── admin/
│   │       ├── dashboard/
│   │       │   └── page.tsx    # Admin analytics dashboard
│   │       └── users/
│   │           └── page.tsx    # User management
│   ├── components/
│   │   ├── ClientProviders.tsx  # Context providers wrapper
│   │   └── layout/
│   │       ├── Navbar.tsx       # Glassmorphic responsive navbar
│   │       └── Footer.tsx       # Multi-column footer
│   ├── context/
│   │   ├── AuthContext.tsx      # Authentication state & methods
│   │   ├── CartContext.tsx      # Cart state & persistence
│   │   └── ThemeContext.tsx     # Dark mode toggle
│   └── lib/
│       └── data.ts              # Mock data store & helpers
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── next.config.ts
```

---

## 🗺 Pages & Routes

| Route | Page | Access | Description |
|-------|------|--------|-------------|
| `/` | Landing | 🌐 Public | Hero section, features, products, testimonials |
| `/auth` | Authentication | 🌐 Public | Login & signup with role selection |
| `/shop` | Shop | 🛒 Customer | Product grid with filters & search |
| `/cart` | Cart | 🛒 Customer | Shopping cart with quantity controls |
| `/checkout` | Checkout | 🛒 Customer | Multi-step checkout with payment |
| `/farmer/dashboard` | Dashboard | 🌾 Farmer | Analytics, charts, recent orders |
| `/farmer/products` | Products | 🌾 Farmer | Add, edit, delete products |
| `/farmer/orders` | Orders | 🌾 Farmer | View & update order statuses |
| `/admin/dashboard` | Dashboard | 🛡️ Admin | Platform-wide analytics |
| `/admin/users` | Users | 🛡️ Admin | Manage all platform users |

---

## 🔑 Demo Credentials

The app comes pre-loaded with demo accounts for instant testing:

| Role | Email | Password | What you'll see |
|------|-------|----------|-----------------|
| 👨‍🌾 **Farmer** | `rajesh@farm.com` | `farmer123` | Dashboard with charts, product management, orders |
| 🛒 **Customer** | `priya@email.com` | `customer123` | Product shop, cart, checkout flow |
| 👨‍💼 **Admin** | `admin@farmdirect.com` | `admin123` | Platform analytics, user management |

> **Additional farmer accounts:** `lakshmi@farm.com` and `arun@farm.com` (password: `farmer123`)
> **Additional customer:** `vikram@email.com` (password: `customer123`)

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| 🟢 Primary | `#16a34a` | Buttons, links, accents |
| 🟢 Primary Dark | `#15803d` | Hover states |
| 🟡 Secondary | `#d97706` | Harvest gold, badges |
| 🟢 Accent | `#059669` | Emerald highlights |
| ⬛ Dark BG | `#0f172a` | Hero sections, dark mode |

### Typography

| Font | Weight | Usage |
|------|--------|-------|
| **Outfit** | 400–900 | Headings, hero text |
| **Inter** | 300–800 | Body text, UI elements |

### Design Tokens

- **Border Radius**: `rounded-2xl` (cards), `rounded-full` (buttons, badges)
- **Glass Effect**: `backdrop-blur-lg` with `bg-white/10` and subtle borders
- **Shadows**: Layered soft shadows with green tint (`shadow-primary/25`)
- **Animations**: Spring-based (Framer Motion), 0.3–0.6s duration

---

## 📸 Screenshots

### Landing Page
The landing page features a full-screen hero with parallax scrolling, floating emoji animations, feature highlights, a product showcase, testimonials, and a call-to-action section.

### Authentication
Split-screen design with an animated decorative panel, role selection cards, password strength indicator, and convenient demo credentials display.

### Shop
Responsive product grid with category filters, organic toggle, price sorting, live search, and a detailed product modal with farmer information.

### Farmer Dashboard
Analytics cards with trend indicators, interactive revenue charts (Area), orders-per-month charts (Bar), and a recent orders table.

### Admin Dashboard
Platform-wide stats, revenue trend line chart, user distribution pie chart, orders-by-category bar chart, and a real-time activity feed.

---

## 🔧 Customization

### Adding Products
Products are stored in `src/lib/data.ts`. Add new entries to the `PRODUCTS` array:

```typescript
{
  id: 'prod-21',
  name: 'Your Product Name',
  description: 'Product description...',
  price: 50,
  unit: 'kg',
  category: 'vegetables', // vegetables | fruits | grains | dairy | herbs
  image: '🥬',            // Emoji as placeholder
  stock: 100,
  farmerId: 'farmer-1',
  farmerName: 'Farmer Name',
  farmName: 'Farm Name',
  isOrganic: true,
  rating: 4.5,
  reviews: 0,
  createdAt: new Date().toISOString(),
}
```

### Adding Users
Add entries to the `USERS` array in `src/lib/data.ts`:

```typescript
{
  id: 'farmer-4',
  name: 'New Farmer',
  email: 'newfarmer@farm.com',
  password: 'password123',
  role: 'farmer', // farmer | customer | admin
  farmName: 'New Farm',
  isActive: true,
  avatar: '👨‍🌾',
  createdAt: new Date().toISOString(),
}
```

### Theming
Modify CSS custom properties in `src/app/globals.css` under `:root` (light) and `[data-theme="dark"]` (dark) selectors.

---

## 🗺️ Roadmap

- [ ] MongoDB integration for persistent data storage
- [ ] NextAuth.js v5 for production-ready authentication
- [ ] Real payment gateway integration (Razorpay / Stripe)
- [ ] Image upload for product photos
- [ ] Real-time order tracking with WebSocket
- [ ] Email notifications for order updates
- [ ] Farmer profile pages with reviews
- [ ] PWA support for mobile installation
- [ ] Multi-language support (i18n)
- [ ] Advanced analytics with date range filters

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines

- Follow the existing code style and naming conventions
- Use TypeScript for all new files
- Add meaningful commit messages
- Test across mobile, tablet, and desktop viewports
- Ensure dark mode compatibility for all new components

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with 💚 for Farmers 🌱
</p>
