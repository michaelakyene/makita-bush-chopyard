# 🍽️ Makita Bush Chopyard

> A modern restaurant ordering system built with Next.js 15, Firebase, and Tailwind CSS.

---

## ✨ Features

### Customer Features

- 🏠 **Home Page** - Hero section, featured items, category browsing
- 🔍 **Browse Menu** - Search, filter by category, sort by price/popularity
- 🛒 **Shopping Cart** - Add/remove items, update quantities, persistent storage
- 📝 **Checkout** - Guest or logged-in checkout with delivery options
- 📱 **WhatsApp Notifications** - Order confirmation sent to restaurant staff
- 👤 **User Profile** - Order history, account management
- 🔐 **Authentication** - Email/Password and Google Sign-In

### Admin Features

- 📊 **Dashboard** - Real-time statistics, recent orders
- 📦 **Order Management** - View all orders, update status
- 🍕 **Menu Management** - CRUD operations for menu items and categories
- 👥 **Staff Management** - Manage staff and admin roles
- 📈 **Reports** - Sales analytics, top-selling items

---

## 🛠️ Tech Stack

| Category             | Technology                                  |
| -------------------- | ------------------------------------------- |
| **Framework**        | Next.js 15 (App Router)                     |
| **Language**         | TypeScript                                  |
| **Styling**          | Tailwind CSS                                |
| **UI Components**    | shadcn/ui                                   |
| **Authentication**   | Firebase Auth                               |
| **Database**         | Firebase Firestore                          |
| **File Storage**     | Firebase Storage                            |
| **State Management** | Zustand (Cart) + Context API (Auth)         |
| **Fonts**            | Fraunces, Plus Jakarta Sans, JetBrains Mono |
| **Hosting**          | Netlify / Vercel                            |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase Account
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/makita-bushchopyard.git

# Navigate to project directory
cd makita-bushchopyard

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at [http://localhost:3000](http://localhost:3000)

### Environment Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable the following services:
   - ✅ Authentication (Email/Password + Google)
   - ✅ Firestore Database (Production mode)
   - ✅ Storage

3. Copy `.env.local.example` to `.env.local` and fill in your Firebase config:

```env
# Client-side Firebase Config
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

4. Deploy Firestore security rules:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules
```

### Database Seeding

```bash
# Seed sample menu data
npm run seed

# Create default admin account
npm run create-admin
```

---

## 📁 Project Structure

```
makita-bushchopyard/
├── src/
│   ├── app/
│   │   ├── (shop)/          # Customer-facing pages
│   │   │   ├── page.tsx     # Home page
│   │   │   ├── browse/      # Menu browsing
│   │   │   ├── cart/        # Shopping cart
│   │   │   ├── checkout/    # Checkout flow
│   │   │   ├── orders/      # Order history
│   │   │   └── profile/     # User profile
│   │   ├── admin/           # Admin panel
│   │   │   ├── login/       # Admin login
│   │   │   ├── dashboard/   # Admin dashboard
│   │   │   ├── orders/      # Order management
│   │   │   ├── menu/        # Menu management
│   │   │   └── staff/       # Staff management
│   │   ├── login/           # Customer login
│   │   └── register/        # Customer registration
│   ├── components/
│   │   └── ui/              # shadcn/ui components
│   ├── lib/
│   │   ├── auth/            # Authentication logic
│   │   ├── cart/            # Cart state management
│   │   ├── firebase/        # Firebase configuration
│   │   ├── shop/            # Menu fetching utilities
│   │   ├── whatsapp/        # WhatsApp integration
│   │   └── constants.ts     # App-wide constants
│   ├── types/               # TypeScript type definitions
│   └── hooks/               # Custom React hooks
├── scripts/
│   ├── seed.ts              # Database seeding
│   ├── create-admin.ts      # Admin account creation
│   └── promote-to-admin.ts  # User role promotion
├── public/
│   └── menu/                # Menu item images
├── firestore.rules          # Firestore security rules
├── netlify.toml             # Netlify deployment config
├── tailwind.config.js       # Tailwind CSS config
└── tsconfig.json            # TypeScript config
```

---

## 🔄 User Flow

```
Visitor → Browse Menu → Add to Cart → Checkout → Place Order → Order Confirmation
```

---

## 🛡️ Admin Panel

### Access Admin Panel

1. Navigate to `/admin/login`
2. Enter admin credentials
3. Access the management dashboard

### Test Admin Credentials

| Role  | Email              | Password       |
| ----- | ------------------ | -------------- |
| Admin | `admin@makita.com` | `Admin@123456` |

---

## 📱 WhatsApp Integration

Orders are automatically sent to the restaurant's WhatsApp number:

1. Customer places order
2. A WhatsApp link is generated
3. Customer clicks "Send to WhatsApp"
4. Pre-filled message opens in WhatsApp
5. Restaurant receives the order notification

---

## 🚢 Deployment

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify init
netlify deploy --prod
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
vercel --prod
```

### Environment Variables Required

```env
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Firebase](https://firebase.google.com/) for backend services
- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for styling

---

<div align="center">
  Made with ❤️ by the Makita Bush Chopyard Team
</div>

---
