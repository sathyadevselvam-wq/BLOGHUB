# 📚 BlogHub - Complete Setup Guide

This guide will walk you through setting up the full-stack BlogHub platform from scratch.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Running the Application](#running-the-application)
5. [Database Setup & Seeding](#database-setup--seeding)
6. [Troubleshooting](#troubleshooting)
7. [Deployment](#deployment)
8. [API Testing](#api-testing)

---

## Prerequisites

Before you start, ensure you have the following installed:

### Required Software
- **Node.js** v14 or higher - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)

### External Services
- **MongoDB Atlas Account** - [Create free account](https://www.mongodb.com/cloud/atlas)
  - Free tier includes 512MB storage (enough for development)
  - Create a cluster and database

### Optional Tools for API Testing
- **Postman** - [Download](https://www.postman.com/downloads/)
- **Insomnia** - [Download](https://insomnia.rest/)
- **VS Code** - [Download](https://code.visualstudio.com/)

### Verify Installation
```bash
node --version    # Should show v14+
npm --version     # Should show 6+
git --version     # Should show version
```

---

## Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This installs all required packages listed in `package.json`:
- express
- mongoose
- bcrypt
- jsonwebtoken
- dotenv
- cors
- helmet
- express-rate-limit
- express-mongo-sanitize
- nodemon (for development)

### Step 3: Setup MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign in or create an account
3. Create a new project (e.g., "BlogHub")
4. Create a new cluster (free tier is fine)
5. Create a database user:
   - Database access → Add database user
   - Username: `bloghub_user`
   - Password: Generate secure password
   - Built-in role: `readWriteAnyDatabase`
6. Whitelist IP:
   - Network access → Add IP whitelist
   - Add your IP or allow 0.0.0.0/0 for development
7. Get connection string:
   - Clusters → Connect → Connect your application
   - Copy connection string (MongoDB for Node.js)

### Step 4: Create Environment File
```bash
cp .env.example .env
```

### Step 5: Configure Environment Variables
Edit `.env` file with your settings:

```env
# MongoDB Connection
MONGO_URI=mongodb+srv://bloghub_user:password@cluster0.xxxxx.mongodb.net/blog_db

# JWT Configuration
JWT_SECRET=your_very_secure_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Important Security Note:** In production, use strong random secrets!

Example to generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 6: Test Backend Connection
```bash
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB Connected: cluster0.xxxxx.mongodb.net
```

If you see these messages, your backend is configured correctly!

### Step 7: Seed Database with Sample Data (Optional but Recommended)
Stop the server (Ctrl+C) and run:
```bash
npm run seed
```

Output:
```
✓ Database seeded successfully!

Sample credentials:
User 1: john@example.com / password123
User 2: jane@example.com / password123
User 3: mike@example.com / password123
```

---

## Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd ../frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

Installs:
- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- postcss
- autoprefixer
- vite (build tool)

### Step 3: Create Environment File
```bash
cp .env.example .env
```

### Step 4: Configure Environment Variables
Edit `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

This tells the frontend where to find the backend API.

### Step 5: Verify Configuration
Check that these files exist:
- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind CSS config
- `postcss.config.js` - PostCSS config
- `index.html` - Entry HTML file
- `src/main.jsx` - React entry point
- `src/App.jsx` - Main App component

---

## Running the Application

### Method 1: Run Backend and Frontend in Separate Terminals

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Wait for "Server running on port 5000" message.

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Wait for "Local: http://localhost:5173" message.

Open browser to `http://localhost:5173`

### Method 2: Using Concurrently (Optional)

If you want to run both from one terminal:

1. In root directory, install concurrently:
```bash
npm install -D concurrently
```

2. Add to root `package.json`:
```json
{
  "scripts": {
    "dev": "concurrently \"cd backend && npm run dev\" \"cd frontend && npm run dev\""
  }
}
```

3. Run:
```bash
npm run dev
```

---

## Database Setup & Seeding

### Automatic Seeding
```bash
cd backend
npm run seed
```

Creates:
- **3 Sample Users** with posts and comments
- **5 Sample Blog Posts** across different categories
- **3 Sample Comments** on posts

**Test Credentials:**
```
Email: john@example.com
Password: password123

Email: jane@example.com
Password: password123

Email: mike@example.com
Password: password123
```

### Manual Database Setup
If you prefer to set up manually:

1. Skip the seed step
2. Register a new user through the UI at `http://localhost:5173/register`
3. Create posts and comments through the application

### Verify Database in MongoDB Atlas
1. Go to MongoDB Atlas
2. Clusters → Browse Collections
3. Select `blog_db` database
4. See collections: `users`, `posts`, `comments`

---

## Testing the Application

### User Flow Test

1. **Register** (if no seeded data)
   - Go to `http://localhost:5173/register`
   - Fill in username, email, password
   - Click Register

2. **Login**
   - Go to `http://localhost:5173/login`
   - Enter email and password
   - Click Login

3. **Create Post**
   - Click "Create Post" in navbar
   - Fill in post details
   - Submit

4. **View Post**
   - Click "Read More" on any post card
   - View full post, comments, and author info

5. **Add Comment** (logged in)
   - Scroll to comments section
   - Type comment
   - Click "Post Comment"

6. **Like Post**
   - Click the heart icon (❤️)
   - Like count should increase

7. **Dashboard**
   - Click "Dashboard" in navbar
   - View your posts and analytics

8. **Profile**
   - Click your username in navbar
   - View and edit profile

### Test with Sample Data
If you seeded the database:
1. Login with `john@example.com / password123`
2. View all posts on home page
3. Click on any post to view details and comments
4. Create a new post
5. Add comments to other users' posts
6. Like posts and see counts update

---

## Troubleshooting

### Backend Won't Start

**Error: "Cannot find module"**
```bash
cd backend
rm -rf node_modules
npm install
npm run dev
```

**Error: "MongoDB connection failed"**
- Check MONGO_URI in .env is correct
- Verify MongoDB Atlas IP whitelist includes your IP
- Ensure database user exists and credentials are correct
- Check if `.mongodb.net` is in the URI

**Error: "Port 5000 already in use"**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or use different port in .env
PORT=5001
```

### Frontend Won't Start

**Error: "Cannot find module"**
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

**Error: "Cannot reach localhost:5000"**
- Ensure backend is running: `npm run dev` in backend folder
- Check VITE_API_URL in .env is correct
- Check browser console (F12) for errors

**Error: "Port 5173 already in use"**
- Vite will use the next available port automatically
- Check terminal for the actual port (usually shows as "Local: http://localhost:5174")

### Database Seeding Fails

**Error: "MONGO_URI not found"**
- Ensure .env file exists in backend folder
- Ensure MONGO_URI is set correctly

**Error: "Connection failed"**
- Same as MongoDB connection issues above
- Try connecting to MongoDB Atlas directly first

**Error: "Duplicate key error"**
- Database already has data
- Clear collections first:
```javascript
// In MongoDB Atlas compass or shell
db.users.deleteMany({})
db.posts.deleteMany({})
db.comments.deleteMany({})
```
- Then run seed again

### API Endpoints Not Working

**Error: 401 Unauthorized**
- Not logged in or token expired
- Login again and retry

**Error: 403 Forbidden**
- Not authorized to perform action
- Can only edit/delete own posts and comments

**Error: 404 Not Found**
- Endpoint doesn't exist
- Check API documentation
- Verify URL spelling

---

## Deployment

### Deploy Backend to Render

1. **Prepare Code**
   - Ensure all code is committed to GitHub
   - Push to GitHub

2. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

3. **Deploy**
   - Dashboard → New → Web Service
   - Connect GitHub repository
   - Branch: main
   - Build command: `npm install`
   - Start command: `node server.js`
   - Add environment variables:
     - `MONGO_URI`: Your MongoDB Atlas URI
     - `JWT_SECRET`: Secure random key
     - `CLIENT_URL`: Your frontend URL (e.g., https://yoursite.vercel.app)

4. **Get Backend URL**
   - After deployment, Render gives you a URL
   - Update `VITE_API_URL` in frontend

### Deploy Frontend to Vercel

1. **Prepare Code**
   - Commit and push to GitHub

2. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

3. **Deploy**
   - Import your frontend repository
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variables:
     - `VITE_API_URL`: Your Render backend URL

4. **Custom Domain** (Optional)
   - Vercel allows free custom domain linking

### Deploy to MongoDB Atlas (Already Done)
- You're already using MongoDB Atlas for your database
- No additional deployment needed

### Production Checklist

**Backend:**
- [ ] Set `NODE_ENV=production` in .env
- [ ] Use strong `JWT_SECRET`
- [ ] Enable HTTPS
- [ ] Set up proper CORS with frontend domain
- [ ] Enable MongoDB Atlas IP whitelist
- [ ] Configure rate limiting limits
- [ ] Set up error logging
- [ ] Database backups enabled

**Frontend:**
- [ ] Build test: `npm run build`
- [ ] Update `VITE_API_URL` to production backend
- [ ] Enable HTTPS
- [ ] Set up CDN for static assets
- [ ] Configure error tracking
- [ ] Test on production environment

---

## API Testing

### Using Postman

1. **Create Collection**
   - New → Collection
   - Name: "BlogHub API"

2. **Create Requests**

**Register:**
```
POST http://localhost:5000/api/auth/register
Headers: Content-Type: application/json

Body:
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Headers: Content-Type: application/json

Body:
{
  "email": "test@example.com",
  "password": "password123"
}
```

Copy the token from response.

**Get Profile:**
```
GET http://localhost:5000/api/auth/profile
Headers: Authorization: Bearer <paste_token_here>
```

**Create Post:**
```
POST http://localhost:5000/api/posts
Headers: 
  - Content-Type: application/json
  - Authorization: Bearer <token>

Body:
{
  "title": "Test Post",
  "description": "Test description",
  "content": "Test content",
  "category": "Technology",
  "tags": ["test", "api"]
}
```

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

## Useful Commands Reference

### Backend
```bash
cd backend

# Development
npm run dev          # Start with hot reload

# Production
npm start            # Start server

# Database
npm run seed         # Seed with sample data

# Clean install
rm -rf node_modules
npm install
```

### Frontend
```bash
cd frontend

# Development
npm run dev          # Start dev server

# Production
npm run build        # Create production build
npm run preview      # Preview build

# Clean install
rm -rf node_modules
npm install
```

---

## Next Steps

1. ✅ Setup completed!
2. Start building and customizing
3. Add more features as needed
4. Deploy when ready
5. Monitor and maintain

---

## Support & Help

- **Documentation**: See `README.md` in root folder
- **Backend Docs**: See `backend/README.md`
- **Frontend Docs**: See `frontend/README.md`
- **Issues**: Check troubleshooting section above
- **GitHub**: Push code to repository

---

## Project Summary

Your BlogHub application includes:

✅ User authentication with JWT
✅ Create, edit, delete blog posts
✅ Comments on blog posts
✅ Like and bookmark features
✅ Search and filter functionality
✅ User dashboard with analytics
✅ Responsive design
✅ Production-ready architecture
✅ Security best practices
✅ Database seeding with sample data

**Start the app and begin blogging! 📝✨**

For detailed API documentation, see the main README.md file.
