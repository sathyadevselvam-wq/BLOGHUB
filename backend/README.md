# BlogHub Backend

Express.js server for the BlogHub blogging platform. Handles authentication, blog post management, and comments.

## Prerequisites

- Node.js v14+
- MongoDB Atlas account or local MongoDB instance
- npm or yarn

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create .env file**
   ```bash
   cp .env.example .env
   ```

3. **Configure MongoDB connection**
   Edit `.env` and add your MongoDB URI:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_db
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   PORT=5000
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```

## Running the Server

### Development Mode
```bash
npm run dev
```
Starts the server with nodemon for auto-reload.

### Production Mode
```bash
npm start
```

### Seed Database with Sample Data
```bash
npm run seed
```

## API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Posts
- `GET /api/posts` - Get all posts with pagination
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `POST /api/posts/:id/like` - Like/unlike post (protected)
- `POST /api/posts/:id/bookmark` - Bookmark post (protected)

### Comments
- `POST /api/comments/:postId` - Add comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)
- `POST /api/comments/:id/like` - Like/unlike comment (protected)

## Project Structure

```
backend/
├── models/           # MongoDB models (User, Post, Comment)
├── controllers/      # Request handlers
├── routes/          # API routes
├── middleware/      # Express middleware (auth, error handling)
├── config/          # Database configuration
├── utils/           # Helper functions (JWT, validators, seedData)
├── server.js        # Express app and server setup
└── package.json
```

## Database Models

### User
- username (unique, required)
- email (unique, required)
- password (hashed, required)
- profileImage
- bio
- posts
- bookmarks
- timestamps

### Post
- title (required)
- description (required)
- content (required)
- image
- category (enum)
- tags (array)
- author (reference to User)
- comments (array of Comment IDs)
- likes (array of User IDs)
- likesCount
- commentsCount
- views
- published
- timestamps

### Comment
- content (required)
- user (reference to User)
- post (reference to Post)
- likes (array of User IDs)
- likesCount
- timestamps

## Security Features

- JWT authentication with 7-day expiration
- Password hashing with bcrypt
- Input validation and sanitization
- MongoDB injection prevention
- Helmet.js security headers
- Rate limiting (100 requests per 15 minutes)
- CORS protection
- Error handling middleware

## Dependencies

- express - Web framework
- mongoose - MongoDB ODM
- bcrypt - Password hashing
- jsonwebtoken - JWT generation
- dotenv - Environment variables
- cors - CORS middleware
- helmet - Security headers
- express-mongo-sanitize - Data sanitization
- express-rate-limit - Rate limiting
- nodemon (dev) - Auto-reload

## Environment Variables

Create a `.env` file with:

```env
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/blog_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## Testing the API

Use Postman, Insomnia, or curl to test endpoints. Remember to include JWT token in Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Troubleshooting

### MongoDB Connection Issues
- Verify MONGO_URI is correct
- Check MongoDB Atlas whitelist IP address
- Ensure database user has correct permissions

### JWT Errors
- Check JWT_SECRET is set in .env
- Verify token is included in Authorization header
- Ensure token is not expired

### CORS Errors
- Verify CLIENT_URL in .env matches frontend URL
- Check CORS configuration in server.js

## License

MIT

## Support

For issues or questions, please create an issue or contact the development team.
