# 🍕 Food Delivery App

A full-stack food delivery web application built with the **MERN-inspired stack** — React, Node.js, and Express — using local JSON file storage. No external database or cloud services required.

---

## 🚀 Features

### Customer Frontend
- Browse food items by category
- Add / remove items from cart
- User registration and login (JWT authentication)
- Place orders with delivery address
- View order history and status

### Admin Panel
- Add new food items with image upload
- View and delete existing food items
- Manage and update order statuses (Food Processing → Out for Delivery → Delivered)

### Backend API
- RESTful API built with Express.js
- Local JSON file as database (no MongoDB needed)
- Local image storage (no Cloudinary needed)
- Dummy payment flow (no Stripe needed)
- JWT-based authentication
- Password hashing with bcrypt

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Axios, React Router |
| Admin Panel | React, Vite, Axios |
| Backend | Node.js, Express.js |
| Auth | JWT, bcrypt |
| Storage | Local JSON file + Local file system |
| Image Upload | Multer |

---

## 📁 Project Structure

```
food-delivery/
├── backend/          # Express REST API
│   ├── controllers/  # Business logic
│   ├── middleware/   # Auth middleware
│   ├── routes/       # API routes
│   ├── data/         # Local JSON database (auto-created)
│   └── uploads/      # Uploaded food images
├── frontend/         # Customer-facing React app
│   └── src/
│       ├── components/
│       ├── pages/
│       └── Context/  # Global state (StoreContext)
└── admin/            # Admin panel React app
    └── src/
        ├── components/
        └── pages/
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher

### Installation & Running

Open **3 separate terminals**:

**Terminal 1 — Backend**
```bash
cd backend
npm install
npm run server
```
Backend runs on: `http://localhost:4000`

**Terminal 2 — Frontend**
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

**Terminal 3 — Admin Panel**
```bash
cd admin
npm install
npm run dev
```
Admin panel runs on: `http://localhost:5174`

---

## 📋 Usage

1. Open the **Admin Panel** at `http://localhost:5174`
2. Go to **Add Items** and upload food items with images
3. Open the **Frontend** at `http://localhost:5173`
4. **Sign up** for an account
5. Browse food, add to cart, and place an order
6. Track order status from the **Admin Panel → Orders**

---

## 🔑 API Endpoints

### Food
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/food/add` | Add a food item |
| GET | `/api/food/find` | Get all food items |
| POST | `/api/food/remove` | Remove a food item |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/user/register` | Register a new user |
| POST | `/api/user/login` | Login user |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/cart/add` | Add item to cart |
| POST | `/api/cart/remove` | Remove item from cart |
| POST | `/api/cart/get` | Get cart data |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/order/place` | Place an order |
| POST | `/api/order/verify` | Verify payment |
| POST | `/api/order/user` | Get user orders |
| GET | `/api/order/all` | Get all orders (admin) |
| POST | `/api/order/status` | Update order status |

---

## 📝 Notes

- Data is stored in `backend/data/store.json` — **do not delete this file** as it contains all your app data
- Food images are stored in `backend/uploads/`
- No external services (MongoDB, Cloudinary, Stripe) are required to run this project

---

## 👨‍💻 Author

Built with ❤️ as a full-stack portfolio project.
