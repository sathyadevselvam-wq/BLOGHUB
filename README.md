# BlogHub - Full Stack Blog Platform

A modern, production-ready blog platform built with React, Node.js, Express, and MongoDB. Share your thoughts, read amazing stories, and connect with the community!

## 🚀 Features

### Authentication
- User registration and login
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes and endpoints
- User profile management

### Blog Management
- Create, edit, and delete blog posts
- Rich text content support
- Post categorization (Technology, Lifestyle, Business, Travel, Food, Health, Education, Entertainment)
- Tag support for better content organization
- Search functionality
- Filter by category
- Post analytics (views, likes, comments)

### Comments System
- Add comments to blog posts
- Delete own comments
- Real-time UI updates
- Comment count tracking
- Nested comments support

### Additional Features
- Like/Unlike posts
- Bookmark posts for later reading
- User dashboard with analytics
- Responsive design (mobile-friendly)
- Dark/Light mode ready
- Beautiful animations and transitions

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - UI library
- **Vite** - Fast build tool
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Helmet** - Security middleware
- **express-rate-limit** - Rate limiting
- **express-mongo-sanitize** - Data sanitization

## 📁 Project Structure

```
BLOG/
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── context/         # React context (Auth)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── utils/           # Utility functions
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
└── backend/
    ├── models/              # Mongoose models
    ├── controllers/         # Request handlers
    ├── routes/              # API routes
    ├── middleware/          # Express middleware
    ├── config/              # Configuration
    ├── utils/               # Utility functions
    ├── server.js            # Express app
    └── package.json
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env file**
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_db
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   JWT_EXPIRE=7d
   PORT=5000
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```

5. **Seed the database (optional)**
   ```bash
   npm run seed
   ```
   This creates sample users, posts, and comments for testing.

6. **Start the backend server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env file**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```
   Application will open at `http://localhost:5173`

## 📚 API Endpoints

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "new_username",
  "bio": "Updated bio",
  "profileImage": "https://example.com/image.jpg"
}
```

### Post Endpoints

#### Get All Posts
```http
GET /api/posts?page=1&limit=10&category=Technology&search=query
```

#### Get Single Post
```http
GET /api/posts/:id
```

#### Create Post
```http
POST /api/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Post Title",
  "description": "Short description",
  "content": "Full content",
  "image": "https://example.com/image.jpg",
  "category": "Technology",
  "tags": ["tag1", "tag2"]
}
```

#### Update Post
```http
PUT /api/posts/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "content": "Updated content",
  "image": "https://example.com/image.jpg",
  "category": "Technology",
  "tags": ["tag1", "tag2"]
}
```

#### Delete Post
```http
DELETE /api/posts/:id
Authorization: Bearer <token>
```

#### Like Post
```http
POST /api/posts/:id/like
Authorization: Bearer <token>
```

#### Bookmark Post
```http
POST /api/posts/:id/bookmark
Authorization: Bearer <token>
```

### Comment Endpoints

#### Add Comment
```http
POST /api/comments/:postId
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Comment text"
}
```

#### Delete Comment
```http
DELETE /api/comments/:id
Authorization: Bearer <token>
```

#### Like Comment
```http
POST /api/comments/:id/like
Authorization: Bearer <token>
```

## 🧪 Sample Credentials (After Seeding)

Use these credentials to test the application after running the seed script:

```
User 1:
Email: john@example.com
Password: password123

User 2:
Email: jane@example.com
Password: password123

User 3:
Email: mike@example.com
Password: password123
```

## 🔐 Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Input validation and sanitization
- ✅ MongoDB injection prevention
- ✅ Helmet.js for HTTP security headers
- ✅ Rate limiting on endpoints
- ✅ CORS protection
- ✅ Protected routes with authorization

## 📱 Frontend Pages

- **Home** - Browse all blog posts with search and filter
- **Login** - User authentication
- **Register** - New user registration
- **Blog Details** - Read full post with comments
- **Create Post** - Create new blog post (protected)
- **Edit Post** - Edit existing post (protected)
- **Dashboard** - User's blog management with analytics (protected)
- **Profile** - User profile management (protected)
- **404** - Page not found

## 🚀 Deployment

### Deploy Backend to Render

1. Push your code to GitHub
2. Go to [Render.com](https://render.com)
3. Create new Web Service
4. Connect your GitHub repository
5. Set environment variables
6. Deploy

### Deploy Frontend to Vercel

1. Push your code to GitHub
2. Go to [Vercel.com](https://vercel.com)
3. Import your repository
4. Set `VITE_API_URL` environment variable
5. Deploy

## 📝 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🛣️ Future Enhancements

- [ ] Dark/Light mode toggle
- [ ] Email notifications
- [ ] User following system
- [ ] Advanced search filters
- [ ] Post recommendations
- [ ] Social sharing features
- [ ] Admin dashboard
- [ ] Post drafts
- [ ] Scheduled posts
- [ ] Analytics dashboard

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or issues, please open an issue on GitHub or contact the development team.

---

**Happy Blogging! 📚✨**

Built with ❤️ by the BlogHub Team
