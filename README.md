# 🍔 FoodExpress | Online Food Ordering System

FoodExpress is a responsive food-ordering application built with React, Vite, Node.js, Express, and MongoDB. Browse 16 dishes across 8 categories, build your cart, and try the demo checkout.

## 🚀 Live Demo

**[Open FoodExpress](https://foodexpress-online-ordering.onrender.com)** · **[Browse the Menu](https://foodexpress-online-ordering.onrender.com/menu)**

The hosted frontend uses a built-in menu and demo checkout. Orders placed in the live demo are not saved to MongoDB. The frontend can connect to a separately hosted backend through `VITE_API_URL`.

## ✨ Features

- **16 dishes across 8 categories** with food images, prices, and dish details
- **Menu search and filters** by category and vegetarian options
- **Sorting** by price or rating
- **Persistent cart** with quantity controls and automatic totals
- **Login, registration, and checkout screens**
- **Responsive layouts** for desktop and mobile

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Frontend hosting | Render |

## 📂 Project Structure

```text
Online-Food-Ordering-System/
├── client/                         # React frontend
├── server(Node.js Backend)/
│   └── backend/                    # Express API and MongoDB models
└── README.md
```

## ⚙️ Run Locally

### 1. Start the frontend

```bash
git clone https://github.com/SANNKUMARSAH/Online-Food-Ordering-System.git
cd Online-Food-Ordering-System/client
npm ci
npm run dev
```

Open the local URL printed by Vite. You can browse the built-in menu and use the cart immediately.

### 2. Start the backend

Open a second terminal from the repository root.

```bash
cd "server(Node.js Backend)/backend"
npm ci
```

Create a `.env` file inside the backend folder and set your own values.

```dotenv
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Start the API.

```bash
node server.js
```

Verify the menu endpoint at `http://localhost:5000/api/foods`. To point the frontend at a different backend, set `VITE_API_URL` in `client/.env.local` and restart Vite.

## 👨‍💻 Author

**Sanni Kumar**

[GitHub](https://github.com/SANNKUMARSAH) · [LinkedIn](https://www.linkedin.com/in/sanni-kumar-542994211/) · [Portfolio](https://portfolio-6pgk.vercel.app/)
