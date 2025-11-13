📌 Project Attribution
Project completed as part of SkillVita CVP03 (Capstone Venture Project 03)

This is a comprehensive full-stack application demonstrating advanced development skills in web development, real-time systems, payment integration, and DevOps.

📖 About The Project
GigHub is a production-ready freelance marketplace platform that enables skilled creators to showcase their services and clients to discover and book those services. Built with the MERN stack (MongoDB, Express, React, Node.js), it features real-time chat, secure payment integration, location-based discovery, and a complete booking workflow with reviews and ratings.

🎯 Problem Statement
The disconnect between talented freelancers and clients seeking their services creates missed opportunities. Geographic limitations and lack of centralized platforms make it difficult for:

Creators to find clients and build sustainable income

Clients to discover quality service providers

Both to build trust without verified reviews and secure payments

✨ Our Solution
GigHub bridges this gap by providing a centralized, easy-to-use platform with:

For Creators:

Showcase skills through detailed service listings (gigs)

Manage bookings and track earnings

Real-time communication with clients

Build reputation through verified reviews

For Clients:

Discover local talent with location-based filtering

Secure payments with Razorpay integration

Direct messaging with creators

Leave verified reviews for transparency

🚀 Features
Core Features (MVP)
✅ Secure Authentication - JWT-based login/signup with role-based access control

✅ Gig Management - CRUD operations for creating and managing service listings

✅ Advanced Discovery - Category filtering, price sorting, and location-based recommendations

✅ Booking System - Complete workflow from booking request to completion

✅ Secure Payments - Razorpay integration for safe transactions

✅ Reviews & Ratings - 5-star system with verified reviews after booking completion

✅ User Profiles - Comprehensive creator profiles with statistics

Advanced Features
💬 Real-time Chat - Socket.io-powered 1-on-1 messaging between users

🔔 Notifications System - Real-time notifications with unread badge and dropdown

📊 Creator Dashboard - Analytics dashboard showing gig performance and earnings

🌙 Dark Mode - Seamless light/dark theme toggle with persistence

📱 Responsive Design - Mobile-first design works on all devices

🌍 Geolocation - Browser Geolocation API for distance-based filtering

⚡ Real-time Updates - Live data synchronization using WebSockets

🛠️ Tech Stack
Frontend Architecture
text
React.js (v18+) - Component-based UI library
├── Vite - Lightning-fast build tool
├── React Router v6 - Client-side routing
├── Axios - HTTP client with interceptors
├── Socket.io-client - WebSocket communication
├── Lucide React - Consistent icon system
└── Custom CSS - Modular styling with CSS variables
Backend Architecture
text
Node.js (v18+) - JavaScript runtime
├── Express.js - Web framework with middleware
├── MongoDB + Mongoose - Database & ODM
├── JWT (jsonwebtoken) - Secure authentication
├── bcryptjs - Password hashing
├── Socket.io - Real-time bidirectional communication
├── Razorpay - Payment gateway integration
└── CORS - Cross-origin resource sharing
Database
MongoDB Atlas - Cloud-hosted NoSQL database

Mongoose Schemas - Data modeling and validation

DevOps & Deployment
Git & GitHub - Version control and repository hosting

Vercel - Frontend deployment (automatic from Git)

Render - Backend deployment (free tier)

MongoDB Atlas - Database hosting (free tier)

Environment Management - .env for secure configuration

📦 Installation & Setup
Prerequisites
bash
- Node.js v18 or higher
- npm or yarn package manager
- MongoDB account (Atlas for cloud)
- Git installed
- Code editor (VS Code recommended)
Step 1: Clone Repository
bash
git clone https://github.com/kandiharish/Gig-app.git
cd Gig-app
Step 2: Backend Setup
bash
cd gig-app-backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/gighub?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret_key
EOF

# Start development server
node server.js
# Server runs on http://localhost:5000
Step 3: Frontend Setup
bash
cd ../gig-app-frontend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
VITE_API_URL=http://localhost:5000
EOF

# Start development server
npm run dev
# Frontend runs on http://localhost:5173
Step 4: Verify Setup
Open http://localhost:5173 in your browser

Create test account (Creator role)

Create a test gig

Verify MongoDB connection in backend logs

📂 Project Structure
text
Gig-app/
│
├── gig-app-backend/                    # Express.js Backend
│   ├── models/
│   │   ├── User.js                    # User schema (creators/clients)
│   │   ├── Gig.js                     # Service listing schema
│   │   ├── Booking.js                 # Booking/order schema
│   │   ├── Review.js                  # Review & rating schema
│   │   ├── Notification.js            # Notification schema
│   │   └── Message.js                 # Chat message schema
│   │
│   ├── routes/
│   │   ├── authRoutes.js              # Auth endpoints
│   │   ├── gigRoutes.js               # Gig CRUD endpoints
│   │   ├── bookingRoutes.js           # Booking endpoints
│   │   ├── reviewRoutes.js            # Review endpoints
│   │   ├── paymentRoutes.js           # Razorpay integration
│   │   ├── notificationRoutes.js      # Notification endpoints
│   │   └── adminRoutes.js             # Admin dashboard routes
│   │
│   ├── middleware/
│   │   └── authMiddleware.js          # JWT verification
│   │
│   ├── server.js                      # Express app setup & Socket.io
│   ├── package.json
│   ├── .env                           # Environment variables
│   └── README.md
│
├── gig-app-frontend/                   # React.js Frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx             # Navigation with auth
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx               # Gig listing & discovery
│   │   │   ├── Login.jsx              # User login
│   │   │   ├── Signup.jsx             # User registration
│   │   │   ├── GigDetail.jsx          # Single gig details & booking
│   │   │   ├── CreateGig.jsx          # Create new gig
│   │   │   ├── Dashboard.jsx          # Creator dashboard
│   │   │   ├── Profile.jsx            # User profile management
│   │   │   └── Chat.jsx               # Real-time messaging
│   │   │
│   │   ├── config/
│   │   │   └── api.js                 # API base URL config
│   │   │
│   │   ├── App.jsx                    # Routes & layout
│   │   ├── main.jsx                   # React entry point
│   │   └── App.css                    # Global styles
│   │
│   ├── package.json
│   ├── .env                           # Frontend environment
│   └── vite.config.js                 # Vite configuration
│
├── .gitignore
└── README.md                          # This file
🌐 API Documentation
Base URL
Development: http://localhost:5000

Production: https://gighub-backend.onrender.com

Authentication Endpoints
POST /api/auth/register
Register a new user account

bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "account_type": "creator"
  }'
POST /api/auth/login
Login existing user

bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
GET /api/auth/profile
Get logged-in user profile (requires JWT token)

Gig Endpoints
GET /api/gigs
Retrieve all gigs with optional filters

GET /api/gigs/:id
Get detailed information about a specific gig

POST /api/gigs/create
Create new gig (creator only)

PUT /api/gigs/:id
Update existing gig

DELETE /api/gigs/:id
Delete gig

Booking Endpoints
POST /api/bookings/create
Create new booking request

GET /api/bookings/user
Get all user bookings

PUT /api/bookings/:id/status
Update booking status

Payment Endpoints
POST /api/payment/create-order
Create Razorpay payment order

POST /api/payment/verify-payment
Verify Razorpay payment signature

Review Endpoints
POST /api/reviews/create
Submit review for completed gig

GET /api/reviews/gig/:gigId
Get all reviews for a gig

Notification Endpoints
GET /api/notifications
Get all notifications for logged-in user

PUT /api/notifications/:id/read
Mark notification as read

🔐 Security Features
Authentication & Authorization
JWT tokens with 24-hour expiration

Bcrypt password hashing (salt rounds: 10)

Protected routes with auth middleware

Role-based access control (Creator/Client)

Data Protection
Environment variables for sensitive credentials

CORS configuration for allowed origins

Input validation using Mongoose schemas

SQL injection prevention through MongoDB parameterization

Payment Security
Razorpay payment signature verification

PCI-DSS compliance through payment gateway

No direct card storage (delegated to Razorpay)

🚀 Deployment Guide
Prerequisites for Deployment
GitHub account with code pushed

MongoDB Atlas free account

Vercel account (free)

Render account (free)

Step 1: Setup MongoDB Atlas (5 min)
Create free cluster at https://www.mongodb.com/cloud/atlas

Create database user: gighub_admin

Allow access from anywhere (0.0.0.0/0)

Copy connection string with password

Step 2: Deploy Backend to Render (10 min)
Go to https://render.com and sign up with GitHub

Create new Web Service

Connect your Gig-app repository

Set root directory: gig-app-backend

Build command: npm install

Start command: node server.js

Add environment variables (MONGO_URI, JWT_SECRET)

Deploy (wait 5-10 minutes)

Step 3: Deploy Frontend to Vercel (5 min)
Go to https://vercel.com and sign up with GitHub

Create new project from Gig-app repository

Framework: Vite

Root directory: gig-app-frontend

Add environment variable: VITE_API_URL=YOUR_RENDER_BACKEND_URL

Deploy

Step 4: Update CORS
Update backend CORS to include Vercel URL:

javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-vercel-app.vercel.app'
  ]
}));
Live URLs
Frontend: https://gighub-marketplace.vercel.app

Backend: https://gighub-backend.onrender.com

Database: MongoDB Atlas (cloud)

📊 Database Schemas
User Collection
javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  account_type: Enum ['creator', 'client'],
  phone: String,
  bio: String,
  location: Object,
  rating: Number (0-5),
  reviews_count: Number,
  createdAt: Date,
  updatedAt: Date
}
Gig Collection
javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  category: String (required),
  price: Number (required),
  duration: Number (in days),
  deliverables: String,
  creator: ObjectId (ref: User),
  reviews_count: Number,
  average_rating: Number,
  bookings_count: Number,
  createdAt: Date,
  updatedAt: Date
}
Booking Collection
javascript
{
  _id: ObjectId,
  gig: ObjectId (ref: Gig),
  client: ObjectId (ref: User),
  creator: ObjectId (ref: User),
  requirements: String,
  status: Enum ['pending', 'accepted', 'completed', 'cancelled'],
  amount: Number,
  payment_status: Enum ['pending', 'completed'],
  createdAt: Date,
  completedAt: Date
}
Review Collection
javascript
{
  _id: ObjectId,
  booking: ObjectId (ref: Booking),
  rating: Number (1-5),
  comment: String,
  reviewer: ObjectId (ref: User),
  reviewed_user: ObjectId (ref: User),
  createdAt: Date
}
🎨 Key Technical Implementations
Real-time Chat Architecture
Client A ─── Socket.io ──→ Server ──── Socket.io ──→ Client B
(send message) (receive message)

Payment Flow
User clicks "Book Now"

Frontend sends amount to /api/payment/create-order

Backend creates Razorpay order

Frontend opens Razorpay popup

User completes payment

Razorpay returns payment details

Frontend calls /api/payment/verify-payment

Backend verifies signature

Booking created if verification succeeds

Authentication Flow
User registers with credentials

Password hashed with bcrypt

JWT token generated on login

Token stored in localStorage

Axios includes token in Authorization header

Backend verifies token with authMiddleware

If valid, request proceeds; else returns 401

📈 Performance Optimizations
Frontend: Lazy loading with React Router, code splitting

Backend: MongoDB indexing on frequently queried fields

Database: Lean queries to exclude unnecessary fields

Caching: Browser caching for static assets

Real-time: Efficient Socket.io room management

🐛 Known Issues & Limitations
Current Issues (Being Resolved)
Razorpay test mode needs proper configuration

Socket.io reconnection occasionally drops (implementing retry)

Payment failure scenarios need better error handling

Future Enhancements
 Email notification system

 Advanced search with Elasticsearch

 Portfolio/file uploads for gigs

 Milestone-based payments

 Admin analytics dashboard

 Mobile app (React Native)

 Automated dispute resolution

 Smart recommendations using ML

🧪 Testing
Manual Testing Checklist
 User registration (creator and client)

 User login with JWT verification

 Create gig and view in listings

 Filter gigs by category and price

 Book a gig and make payment (test mode)

 Real-time chat messaging

 Leave review after booking

 View notifications and mark as read

 Update profile information

Test Credentials
text
Creator Account:
- Email: creator@example.com
- Password: test123456

Client Account:
- Email: client@example.com
- Password: test123456

We welcome contributions! Here's how to get started:

Fork the repository

Create feature branch: git checkout -b feature/amazing-feature

Make your changes with clear commits

Push to branch: git push origin feature/amazing-feature

Open Pull Request with description

Contribution Guidelines
Follow existing code style

Add comments for complex logic

Test your changes locally

Update documentation if needed

📝 License
This project is licensed under the MIT License - see the LICENSE file for details.

👨‍💻 Author & Contact
Harish Kandi

GitHub: @kandiharish

Email: kandiharish2005@gmail.com

Location: Hyderabad, Telangana, India



🙏 Acknowledgments & Credits
Organizations
SkillVita - Mentorship and project guidance for CVP03

MongoDB - Excellent database and documentation

Vercel - Seamless frontend deployment

Render - Reliable backend hosting

Razorpay - Payment gateway integration

Technologies & Communities
React.js community for excellent libraries

Node.js and Express.js for robust backend

Socket.io for real-time capabilities

Open-source community for countless dependencies

Special Thanks
Project mentors and reviewers

Team members and collaborators

All contributors and testers

📞 Support & Contact
Getting Help
📧 Email: kandiharish2005@gmail.com

🐙 GitHub Issues: Open an issue

💬 Discussions: GitHub Discussions

Quick Links
Feature Requests

Bug Reports

Documentation

📊 Project Statistics
Lines of Code: ~5000+

Frontend Components: 8 pages

Backend Routes: 30+ endpoints

Database Collections: 6

Real-time Features: 2 (Chat, Notifications)

Third-party Integrations: 3 (Razorpay, Geolocation, Socket.io)

Development Time: ~4 weeks

Team Size: 1 developer

<div align="center">
🎯 Project Highlights
Full-Stack MERN Application | Real-time Communication | Payment Integration | Geolocation Features

Made with ❤️ as part of SkillVita CVP03
<sub>© 2025 GigHub. All rights reserved. | Made by Harish Kandi</sub>

</div>
