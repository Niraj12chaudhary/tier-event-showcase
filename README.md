# Tier-Based Event Showcase

A responsive web application that displays events based on user tier membership using Next.js 14, Clerk.dev, and Supabase.

## Features

- 🔐 Authentication with Clerk.dev
- 🎯 Tier-based event filtering (Free, Silver, Gold, Platinum)
- 📱 Responsive design with Tailwind CSS
- 🚀 Real-time tier upgrades
- 💾 PostgreSQL database with Supabase
- 🔒 Row-Level Security (RLS)

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Authentication**: Clerk.dev
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS

## Setup Instructions

1. **Clone the repository**
   git clone
   cd tier-event-showcase
   npm install

2. **Environment Variables**
   Create `.env.local` with:
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
   CLERK_SECRET_KEY=your_clerk_secret
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key

3. **Database Setup**

- Run the SQL script in your Supabase dashboard
- This creates the events table and sample data

4. **Run the application**
   npm run dev

## Demo User Credentials

Test the application with these tiers:

- **Free**: Sign up normally (default tier)
- **Silver**: Use tier upgrade button after sign up
- **Gold**: Use tier upgrade button after sign up
- **Platinum**: Use tier upgrade button after sign up

## Features Implemented

✅ Clerk.dev authentication
✅ Tier-based event filtering
✅ Responsive UI with Tailwind CSS
✅ Event cards with tier badges
✅ Loading states and error handling
✅ Tier upgrade simulation
✅ Supabase Row-Level Security
✅ Mobile-friendly design

Development Commands

# Install dependencies

npm install

# Run development server

npm run dev

# Build for production

npm run build

# Start production server

npm start

# Lint code

npm run lint
