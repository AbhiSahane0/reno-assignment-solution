# 🏫 School Management App

A full-stack **Next.js + Supabase** project for managing schools.  
This app lets you **add schools** (with details like name, address, city, state, email, contact, and image) and  
**view all schools** in a modern, responsive UI.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/school-management.git
cd school-management
```

npm install

# or

yarn install

# or

pnpm install

This project requires Supabase credentials.
Create a .env.local file in the root of the project and add:

NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_KEY=your-anon-public-key

Then

npm run dev

Technologies Used

Next.js
– React framework for building full-stack apps

Supabase
– Postgres database, authentication, and file storage

Axios
– For API requests

React Hook Form
– Form handling with validation

Tailwind CSS
– Utility-first CSS framework

shadcn/ui
– Prebuilt styled UI components

Lucide Icons
– Modern icon set

React Hot Toast
– For notifications

Features

✅ Add a new school with validation (name, address, email, image, etc.)

✅ Store school data in Supabase Postgres DB

✅ Upload and fetch images from Supabase Storage

✅ View schools in a grid card layout (similar to ecommerce product cards)

✅ Modern UI styled with Tailwind + shadcn/ui

✅ Toast notifications for success & error handling
