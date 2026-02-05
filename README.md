# Online Pharmacy Community Platform

This project is developed for the AE2 assignment (QH0640 – Contemporary Web Applications).

It allows users to search, order, and manage pharmacy products online, and provides admin dashboards for managing products, pharmacies, inventory, and orders.

## Features

### User
- User registration and login (Firebase Authentication)
- Browse and search products by category and location
- Add products to cart
- Place and cancel orders
- View order history
- View pharmacies on an interactive map

### Admin
- Admin dashboard
- Add, update, and delete products
- Manage pharmacies
- Manage inventory
- View and manage orders

## Technologies Used

- Next.js (React App Router)
- React Server Components
- Server Actions
- Firebase Authentication
- Firebase Firestore
- Leaflet Map

## How to Run the Project

1. Clone the repository:
```
git clone https://github.com/Kanekrish/Pharmarcy_community_online_platform.git
```

2. Install dependencies:
```
npm install
```

3. Create a `.env.local` file and add Firebase configuration.

4. Run the project:
```
npm run dev
```

5. Open browser:
```
http://localhost:3000
```

## Test Login Credentials

### Admin
- Email: admin@example.com
- Password: password123

### User
- Email: user@example.com
- Password: password123

## AE2 Requirements Mapping

- a) User authentication – Implemented using Firebase Auth
- b) Product search and filtering – Implemented
- c) Shopping cart – Implemented
- d) Ordering and cancellation – Implemented
- e) Admin management – Implemented
- f) Inventory management – Implemented
- g) Order history – Implemented
- h) Secure server-side logic – Implemented using Server Actions
- i) Map integration – Implemented using Leaflet

## Notes

This project demonstrates the use of modern React techniques and Firebase integration as required by the AE2 assessment.
