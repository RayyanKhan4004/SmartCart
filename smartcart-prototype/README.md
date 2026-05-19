# SmartCart Collective

> **Shop Together. Save Together. Grow Together.**

A collaborative e-commerce platform prototype built with Next.js, Tailwind CSS, shadcn/ui, and Lucide React icons.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Platform Hierarchy](#platform-hierarchy)
- [Business Model](#business-model)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Demo Accounts](#demo-accounts)
- [Routes & Pages](#routes--pages)
- [Group & Chat System](#group--chat-system)
- [Stranger Matching System](#stranger-matching-system)
- [Authentication](#authentication)
- [Role Application System](#role-application-system)
- [Key Features Detail](#key-features-detail)
- [Target Market](#target-market)
- [Growth Roadmap](#growth-roadmap)
- [Competitive Advantages](#competitive-advantages)

---

## Overview

SmartCart Collective is a collaborative e-commerce platform that moves beyond traditional individual buying. It introduces **shared purchasing, group buying, and social commerce** features that enable multiple users to participate in joint purchasing activities.

### Core Problem Solved

| Problem | SmartCart Solution |
|---|---|
| Individual-only purchases | Group Buy, Split Buy, Gifting modes |
| High delivery costs | Shared delivery through grouped orders |
| No group buying system | Structured collaborative purchasing |
| Market gap for collaboration | Social commerce with community features |

---

## Features

### Four Purchasing Modes

1. **Group Buy** - Users form groups to unlock bulk discounts (up to 38% off)
2. **Split Buy (Crowdfunding)** - Multiple users contribute to purchase expensive shared items
3. **Birthday Gifting** - Friends pool money to gift a product to someone
4. **Standard Purchase** - Traditional individual buying

### Group Management

- **Create Groups** - Public or private (invite-only)
- **Join by Invite Code** - Share unique codes like `SC-HEAD-2024`
- **Join by Link** - Shareable URLs for easy joining
- **Real-time Chat** - Built-in messaging for each group
- **Member Tracking** - See who joined, their role, and contribution status

### Stranger Matching

- **Post Buy Requests** - "I want X product, looking for Y people"
- **Browse Requests** - Find others wanting the same product
- **Auto-Match** - When two users click match, a group is created automatically
- **Group Chat** - Matched users can communicate to coordinate

### Role-Based Panels

Five distinct panels with role-specific dashboards, metrics, and management tools.

---

## Platform Hierarchy

```
┌─────────────────────────┐
│     Super Admin Panel    │  ← Overall control & management
│   (Platform Revenue)     │
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│      Admin Panel         │  ← User management, content moderation
│   ($2000-4000/month)     │
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│     Sub Admin Panel      │  ← Operational assistance, support
│   ($1200-2500/month)     │
└────────────┬────────────┘
             │
    ┌────────┼────────┐
    ▼        ▼        ▼
┌──────┐ ┌──────┐ ┌──────┐
│Seller│ │Rider │ │ User │
│Panel │ │Panel │ │Panel │
└──────┘ └──────┘ └──────┘
```

---

## Business Model

| Revenue Stream | Rate | Description |
|---|---|---|
| **Commission** | 2-5% per transaction | Primary revenue from all orders |
| **Delivery Fees** | $2-8 per delivery | Tiered/zone-based logistics fees |
| **Seller Listing** | $10-50/month or $0.50/item | Vendor subscription or per-listing charges |
| **Group Margins** | 5-15% on group deals | Revenue from bulk purchase discounts |

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom shadcn/ui-style components
- **Icons**: Lucide React
- **State Management**: React Context API
- **Build**: Turbopack

---

## Project Structure

```
smartcart-prototype/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout with providers
│   │   ├── page.tsx                      # Home/Landing page
│   │   ├── providers.tsx                 # Auth + Group + Cart context providers
│   │   ├── globals.css                   # Theme & Tailwind config
│   │   │
│   │   ├── (auth)/                       # Auth route group
│   │   │   ├── layout.tsx                # Auth layout (centered)
│   │   │   ├── login/page.tsx            # Login with demo accounts
│   │   │   └── register/page.tsx         # Registration form
│   │   │
│   │   ├── products/page.tsx             # Product catalog (standard + collaborative)
│   │   ├── products/[id]/page.tsx        # Product detail with purchase options
│   │   ├── group-buy/page.tsx            # Group Buy feature page
│   │   ├── split-buy/page.tsx            # Split Buy/Crowdfunding page
│   │   ├── gifting/page.tsx              # Birthday Gifting page
│   │   ├── dashboard/page.tsx            # User dashboard
│   │   │
│   │   ├── find-group/page.tsx           # Find groups + stranger matching
│   │   ├── group/[id]/page.tsx           # Group detail + chat
│   │   │
│   │   ├── cart/page.tsx                 # Shopping cart
│   │   ├── checkout/page.tsx             # Checkout + payment + live tracking
│   │   │
│   │   ├── settings/
│   │   │   └── apply-role/page.tsx       # Role application system
│   │   │
│   │   └── panel/
│   │       ├── super-admin/page.tsx      # Super Admin dashboard
│   │       ├── admin/page.tsx            # Admin dashboard
│   │       ├── sub-admin/page.tsx        # Sub Admin dashboard
│   │       ├── seller/page.tsx           # Seller dashboard
│   │       └── rider/page.tsx            # Rider/Delivery dashboard
│   │
│   ├── components/
│   │   ├── Navbar.tsx                    # Auth-aware navigation + cart count
│   │   ├── Footer.tsx                    # Site footer
│   │   ├── ChatPanel.tsx                 # Group chat component
│   │   └── ui/
│   │       ├── button.tsx                # Button component
│   │       ├── card.tsx                  # Card components
│   │       ├── badge.tsx                 # Badge component
│   │       ├── input.tsx                 # Input component
│   │       └── progress.tsx              # Progress bar component
│   │
│   ├── context/
│   │   ├── AuthContext.tsx               # Auth state + role management
│   │   ├── GroupContext.tsx              # Groups, chat, stranger matching
│   │   └── CartContext.tsx               # Cart, orders, checkout
│   │
│   └── lib/
│       ├── data.ts                       # Mock product/order data
│       └── utils.ts                      # cn() utility
│
├── public/
├── package.json
├── tsconfig.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd smartcart-prototype
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## Demo Accounts

All passwords: `demo123`

| Email | Role | Panel |
|---|---|---|
| `superadmin@smartcart.com` | Super Admin | `/panel/super-admin` |
| `admin@smartcart.com` | Admin | `/panel/admin` |
| `subadmin@smartcart.com` | Sub Admin | `/panel/sub-admin` |
| `seller@smartcart.com` | Seller | `/panel/seller` |
| `rider@smartcart.com` | Rider | `/panel/rider` |
| `user@smartcart.com` | User | `/dashboard` |

---

## Routes & Pages

### Public Routes

| Route | Description |
|---|---|
| `/` | Landing page with hero, features, active groups, CTA |
| `/products` | Product catalog: standard products on top, collaborative below |
| `/products/[id]` | **Product detail page** with info, copyable link, purchase options |
| `/group-buy` | Group Buy feature with active groups + product cards |
| `/split-buy` | Split Buy/Crowdfunding with contribution tracking |
| `/gifting` | Birthday Gifting with gift events |
| `/find-group` | **Browse groups, join by code, create groups, match with strangers** |
| `/group/[id]` | **Group detail page with full chat, members, invite codes** |
| `/login` | Sign in with demo account quick-login |
| `/register` | Create new account |

### Authenticated Routes

| Route | Access | Description |
|---|---|---|
| `/cart` | All users | Shopping cart with quantity controls, order summary |
| `/checkout` | All users | **Full checkout**: shipping → payment → live tracking |
| `/dashboard` | User | Personal stats, activity, participations |
| `/settings/apply-role` | All roles | Apply for platform roles, track applications |
| `/panel/super-admin` | Super Admin | Revenue, users, system health, approve applications |
| `/panel/admin` | Admin | User management, reviews, disputes, top sellers |
| `/panel/sub-admin` | Sub Admin | Orders, support tickets, operational metrics |
| `/panel/seller` | Seller | Product listings, inventory, orders, earnings |
| `/panel/rider` | Rider | Delivery queue, earnings, performance metrics |

---

## Product Detail & Purchase Flow

### Product Detail Page (`/products/[id]`)

Clicking any product opens its detail page with:

- **Product Info**: Image, name, category, rating, reviews, description
- **Copyable Link**: Click "Copy Link" to share the product URL
- **Product ID**: Displayed for reference
- **Pricing**: Current price, original price, savings percentage

### Purchase Options

Every product offers multiple ways to buy:

1. **Add to Cart** (Standard) - Add to cart for immediate checkout
2. **Create Group Buy** - Start a group for this product, get discount
3. **Create Split Buy** - Split the cost with 3 people
4. **Create Gift Pool** - Pool money with 5 friends as a gift

If an existing group exists for the product, a **"Join Existing Group"** button appears.

### Products Page Layout

- **Top Section**: Standard products with "Add to Cart" buttons
- **Bottom Section**: Collaborative products (Group Buy, Split Buy, Gifting)
- **Filters**: Search, category tabs, mode filter buttons
- **CTAs**: All buttons are functional - Add to Cart, Create Group, Join Group, etc.

---

## Cart & Checkout

### Cart Page (`/cart`)

- View all cart items with images, names, quantities
- **Quantity Controls**: +/- buttons to adjust quantities
- **Remove Items**: Trash icon to remove individual items
- **Clear Cart**: Button to empty entire cart
- **Order Summary**: Subtotal, delivery fee (free over $100), tax (8%), total
- **Proceed to Checkout**: Button to start checkout flow

### Checkout Flow (`/checkout`)

**4-Step Process:**

1. **Shipping** - Enter name, address, city, ZIP, phone
2. **Payment** - Choose method: Credit Card, Cash on Delivery, or Digital Wallet
   - Card: Enter card number, expiry, CVV (dummy)
   - COD: Pay on delivery
   - Wallet: Use SmartCart wallet balance
3. **Confirmation** - Order placed with order ID
4. **Live Tracking** - Real-time order tracking with:
   - **Simulated Map** showing store, rider, and destination
   - **Rider Info**: Name, phone, call button
   - **Order Timeline**: Confirmed → Preparing → Picked Up → In Transit → Delivered
   - **Progress Bar** showing delivery progress
   - **Delivery Address** display

---

## Group & Chat System

### Creating a Group

**From `/find-group` → Create Group tab:**
1. Select type: Group Buy, Split Buy, or Gifting
2. Enter product details, target size, deadline
3. Choose **Public** (browsable) or **Private** (invite-only)
4. System generates a unique **Invite Code** (e.g., `SC-X7K2M9`) and redirects to group page

**From Product Pages (`/group-buy`, `/split-buy`, `/gifting`):**
- Each product card has a **"Create Group for This Product"** button
- Clicking it instantly creates a group pre-filled with that product's details
- You're redirected to the group page with chat and invite code ready

**Copy Invite Message:**
- Each product card also has a **"Copy Invite Message"** button
- Copies a pre-formatted message to clipboard like:
  > "Join my SmartCart group buy for 'Wireless Headphones' at $79.99 (38% off)!"
- Paste this message in WhatsApp, Discord, social media to invite known members

### Joining a Group

**By "Join This Group" Button:**
- On `/group-buy`, `/split-buy`, `/gifting` pages, each active group card has a **"Join This Group"** button
- Clicking it instantly adds you to the group
- Button changes to "✓ Joined! Redirecting..." then takes you to the group chat page
- If already joined, button shows **"Go to Group Chat"**

**By Invite Code:**
1. Go to `/find-group` → **Join by Code** tab
2. Enter the code (case-insensitive)
3. Click "Join Group"
4. System adds you and posts a system message in chat

**By Link:**
- Shareable URL: `smartcart.com/group/{id}`
- Opens the group detail page with chat

### Group Chat Features

- Real-time messaging within each group
- System messages for joins, milestones
- Member avatars with initials
- Message timestamps
- Auto-scroll to latest message
- Invite code display in chat header
- Copy-to-clipboard for codes and links

### Demo Groups

| Code | Product | Type | Members | Status |
|---|---|---|---|---|
| `SC-HEAD-2024` | Wireless Headphones | Group Buy | 3/5 | Open |
| `SC-WATCH-2024` | Smart Watch Pro | Split Buy | 3/3 | Full |
| `SC-SPK-2024` | Bluetooth Speaker | Group Buy | 4/6 | Open |

---

## Stranger Matching System

### How It Works

```
User A posts request          User B posts request
"I want Headphones"     ←→   "I want Headphones too!"
        │                           │
        └─────── Both click ────────┘
                    │
              "Match & Create Group"
                    │
              System creates group
              with both as members
              + auto chat room
              + invite code generated
```

### Posting a Request

1. Go to `/find-group` → **Find Strangers** tab
2. Click **Post Request**
3. Select type (Group Buy / Split Buy / Gifting)
4. Enter product name, price, target size, budget
5. Add a message describing what you want
6. Request appears in the public feed

### Matching

1. Browse open requests from other users
2. Find a product you also want
3. Click **Match & Create Group**
4. System instantly creates a group with:
   - Both users as members
   - Auto-generated invite code
   - Welcome messages in chat
   - Redirect to group detail page

### Request Status

- **Open** - Available for matching
- **Matched** - Successfully paired with another user
- **Expired** - No match within time limit

---

## Authentication

### System Design

- **Context-based auth** using React Context API
- **Mock user database** with 6 pre-configured accounts
- **Role-based routing** - each role redirects to its panel
- **Session persistence** via context state
- **Quick login** buttons on login page for demo

### Auth Flow

```
Login → Check credentials → Set user in context → Redirect to role panel
Register → Create new user → Set as "user" role → Redirect to /dashboard
Logout → Clear context → Redirect to /login
```

---

## Role Application System

### Available Roles

| Role | Description | Earnings | Requirements |
|---|---|---|---|
| **Super Admin** | Overall platform control | Revenue share | Platform owner |
| **Admin** | User & content management | $2000-4000/mo | Approved by Super Admin |
| **Sub Admin** | Operations & support | $1200-2500/mo | Approved by Admin |
| **Seller** | Product listings & sales | Revenue minus fees | Business verification |
| **Rider** | Delivery & logistics | $2-8/delivery + tips | Valid license, vehicle |

### Application Process

1. Go to `/settings/apply-role`
2. View all available roles with details
3. Click **Apply for this Role**
4. Fill in reason and experience
5. Submit application
6. Admin reviews in their panel (approve/reject)
7. Status updates: Pending → Approved/Rejected

---

## Key Features Detail

### Group Buy
- Form groups of 3-6+ people
- Unlock discounts up to 38%
- Deadline-based (if group doesn't fill, no one is charged)
- Public or private groups
- Chat coordination

### Split Buy
- Pool money for expensive shared items
- Per-person contribution tracking
- Usage schedule coordination via chat
- Progress bar shows funding status

### Birthday Gifting
- Create gift events for friends
- Contributors pool toward a target
- Recipient stays surprised
- Celebration animation when funded

### Standard Purchase
- Traditional individual checkout
- Same product catalog
- Option to convert to group buy

### Cart & Checkout
- **Cart**: Add/remove items, quantity controls, order summary
- **Checkout Flow**: 4-step process (Shipping → Payment → Confirmation → Tracking)
- **Payment Methods**: Credit Card (dummy), Cash on Delivery, Digital Wallet
- **Live Tracking**: Simulated map with rider location, order timeline, progress bar
- **Free Shipping**: Orders over $100

---

## Target Market

| Segment | Characteristics | Key Needs |
|---|---|---|
| **Students** | Budget-conscious, social | Affordable group purchases |
| **Young Consumers** | Mobile-first, trend-driven | Interactive social shopping |
| **Price-Sensitive** | Deal-seekers | Group discounts, cost sharing |
| **Online Shoppers** | E-commerce experienced | New collaborative models |

---

## Growth Roadmap

| Phase | Timeline | Features |
|---|---|---|
| **MVP (Now)** | Current | Web platform, core collaborative features |
| **Mobile Apps** | 3-6 months | iOS/Android, push notifications, social sharing |
| **Market Expansion** | 6-12 months | Top cities, aggressive seller onboarding |
| **AI Features** | 12-18 months | AI recommendations, dynamic pricing, fraud controls |
| **Logistics** | 18-24 months | Smart routing, rider app upgrades, SLAs |
| **Long-term** | 2+ years | Scalable intelligent commerce ecosystem |

---

## Competitive Advantages

| Feature | SmartCart | Traditional |
|---|---|---|
| Purchasing Model | Collaborative (4 modes) | Individual-only |
| Cost Structure | Shared costs, group discounts | Full price, high delivery |
| Social Integration | In-app groups, gifting, crowdfunding | Limited/none |
| Flexibility | Multiple purchase modes | One-size-fits-all |
| Engagement | Community-driven | Transactional, low stickiness |
| Seller Value | Higher volume, lower CAC | Standard, high promo spend |
| Logistics | Grouped deliveries | One-by-one fulfillment |

---

## Marketing Strategy

1. **Awareness** - Social media campaigns (IG, TikTok, FB), influencer partnerships
2. **Consideration** - Campus promotions, demo booths, micro-influencers
3. **Conversion** - Referral programs, limited-time group deals
4. **Advocacy** - Community features, loyalty rewards, shareable gifting

---

## License

This is a prototype project for demonstration purposes.
