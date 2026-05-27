# BlogHub Frontend

React + Vite + Tailwind CSS frontend for the BlogHub blogging platform.

## Prerequisites

- Node.js v14+
- npm or yarn
- Backend API running on localhost:5000

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create .env file**
   ```bash
   cp .env.example .env
   ```

3. **Configure API URL**
   Edit `.env`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```
Opens application at `http://localhost:5173`

### Production Build
```bash
npm run build
```
Creates optimized build in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/       # Reusable components
│   ├── pages/            # Page components
│   ├── services/         # API service calls
│   ├── context/          # React context (Auth)
│   ├── hooks/            # Custom hooks
│   ├── utils/            # Utility functions
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Tailwind styles
├── public/               # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

## Components

### Layout Components
- **Navbar** - Navigation with user menu
- **Footer** - Footer with links
- **ProtectedRoute** - Route protection wrapper

### Feature Components
- **PostCard** - Blog post card display
- **Comment** - Comment display component
- **LoadingSpinner** - Loading indicator

## Pages

- **Home** - Browse all posts with search and filter
- **Login** - User login page
- **Register** - User registration page
- **BlogDetails** - Individual blog post page
- **CreatePost** - Create new blog post (protected)
- **EditPost** - Edit existing blog post (protected)
- **Dashboard** - User dashboard with analytics (protected)
- **Profile** - User profile management (protected)
- **NotFound** - 404 error page

## Services

### API Service (`services/api.js`)
- Axios instance with JWT token injection
- Error handling
- Request/response interceptors

### API Methods (`services/index.js`)
- **authService** - Authentication methods
- **postService** - Blog post methods
- **commentService** - Comment methods

## Context & Hooks

### AuthContext
- Manages user authentication state
- Stores JWT token
- Provides login/logout/register functions

### useAuth Hook
- Custom hook to access AuthContext
- Used in protected components

## Features

✅ User authentication with JWT
✅ Create, read, update, delete blog posts
✅ Search and filter posts
✅ Like/unlike posts
✅ Bookmark posts
✅ Add/delete comments
✅ User dashboard with analytics
✅ Responsive design
✅ Mobile-friendly
✅ Protected routes
✅ Error handling
✅ Loading states

## Styling

- **Tailwind CSS** - Utility-first CSS framework
- **Responsive Design** - Mobile, tablet, desktop
- **Custom Animations** - Smooth transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

## Dependencies

- react - UI library
- react-dom - React rendering
- react-router-dom - Client-side routing
- axios - HTTP client
- tailwindcss - CSS framework
- postcss - CSS processing
- autoprefixer - CSS vendor prefixes

## Dev Dependencies

- vite - Build tool
- @vitejs/plugin-react - React plugin for Vite

## Performance

- Code splitting with React Router
- Image optimization
- CSS minification
- Bundle optimization with Vite

## Security

- Secure token storage in localStorage
- Protected routes with authentication check
- Input validation
- XSS prevention
- CSRF protection via same-site cookies

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Set `VITE_API_URL` environment variable
4. Deploy

### Netlify

1. Push code to GitHub
2. Connect repository in Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Set environment variables
6. Deploy

### GitHub Pages

1. Add to package.json: `"homepage": "https://username.github.io/repo"`
2. Build: `npm run build`
3. Deploy to gh-pages branch

## Troubleshooting

### API Connection Issues
- Verify backend is running on port 5000
- Check VITE_API_URL in .env
- Verify CORS is enabled on backend
- Check browser console for errors

### Authentication Issues
- Ensure token is stored in localStorage
- Clear browser cache and localStorage
- Check token expiration
- Re-login with credentials

### Build Issues
- Clear `node_modules` and reinstall
- Clear `.vite` cache
- Check Node.js version compatibility

## License

MIT

## Support

For issues or questions, please create an issue on GitHub.

---

Built with ❤️ using React, Vite, and Tailwind CSS
