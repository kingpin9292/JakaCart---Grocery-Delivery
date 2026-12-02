<div align="center">

# 🛒 JakaCart

### Fresh groceries, delivered fast.

A modern full-stack grocery delivery platform for browsing products, placing orders, tracking deliveries, and managing an entire storefront.

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge&logo=vercel)](https://jaka-cart-grocery-delivery.vercel.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Express](https://img.sh-ields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)

</div>

---

## ✨ Overview

**JakaCart** is a complete grocery e-commerce experience with dedicated customer, administrator, and delivery partner interfaces. It combines a responsive React storefront with a secure REST API and PostgreSQL database.

## 🚀 Features

### For Customers

- 🔍 Browse, search, and filter grocery products
- ⚡ Discover flash deals and featured items
- 🛍️ Manage a smooth shopping and checkout experience
- 💳 Stripe-powered card payments
- 📍 Save and manage delivery addresses with map coordinates
- 📦 View order history and track delivery progress
- 🔐 Secure account authentication

### For Administrators

- 📊 Monitor store activity from a dashboard
- ➕ Create, edit, and organize products
- 📋 Review and manage customer orders
- 🚚 Assign and manage delivery partners

### For Delivery Partners

- 🚴 Dedicated partner login
- 📍 View assigned deliveries
- 🗺️ Track and update delivery information
- ✅ Manage active order statuses

## 🧰 Tech Stack

| Area | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Maps | Leaflet & React Leaflet |
| HTTP Client | Axios |
| Backend | Node.js, Express 5 |
| Database | PostgreSQL, Prisma ORM 7 |
| Payments | Stripe |
| File Uploads | Multer & Cloudinary |
| Background Jobs | Inngest |
| Authentication | JWT & bcrypt |
| Email | Nodemailer |

## 📁 Project Structure

```text
JakaCart---Grocery-Delivery/
├── client/                 # React storefront and dashboards
│   ├── src/
│   │   ├── assets/         # Images and static assets
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # Shared application state
│   │   ├── pages/          # Customer, admin, and delivery screens
│   │   ├── types/          # TypeScript definitions
│   │   └── config/         # Frontend configuration
│   └── package.json
│
└── server/                 # Express REST API
    ├── controllers/        # Route handlers
    ├── routes/             # API route definitions
    ├── prisma/             # Database models
    ├── inngest/            # Background functions
    └── package.json
```

## 🔌 API Modules

The backend exposes route groups for:

- Authentication
- Products
- Orders
- Addresses
- Uploads
- Administration
- Delivery partners
- Stripe webhooks
- Inngest background functions

## ⚙️ Environment Variables

### Server

Create `server/.env` and configure the services used by the application:

```env
PORT=5000
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE
JWT_SECRET=your_jwt_secret

STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
```

### Client

Create `client/.env` if your setup requires a custom API or map configuration:

```env
VITE_API_URL=http://localhost:5000/api
```

> Environment variable names may vary depending on how the client and server are configured. Use the names referenced in the source code.

## 🏁 Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A PostgreSQL database
- Stripe, Cloudinary, and email provider accounts for their respective features

### 1. Clone the repository

```bash
git clone https://github.com/kingpin9292/JakaCart---Grocery-Delivery.git
cd JakaCart---Grocery-Delivery
```

### 2. Start the backend

```bash
cd server
npm install
npm run seed
npm run server
```

The API starts on `http://localhost:5000` by default.

### 3. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Vite will print the local development URL, typically `http://localhost:5173`.

### 4. Build for production

```bash
# Frontend
cd client
npm run build

# Backend
cd ../server
npm run build
```

## 🗄️ Database

The Prisma schema includes models for:

- Users
- Delivery addresses
- Products
- Orders
- Delivery partners

Generate the Prisma client and apply migrations as needed:

```bash
cd server
npx prisma generate
npx prisma migrate dev
```

## 🌐 Live Application

Visit the deployed demo:

**https://jaka-cart-grocery-delivery.vercel.app**

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature
   ```
3. Commit your changes:
   ```bash
   git commit -m "Add your feature"
   ```
4. Push your branch:
   ```bash
   git push origin feature/your-feature
   ```
5. Open a pull request

## 📄 License

A license is not currently specified in this repository. Please contact the repository owner before reusing or distributing the project commercially.

---

<div align="center">

Built with ❤️ for fast, convenient grocery shopping.

</div>
