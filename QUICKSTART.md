# Quick Start Guide - Template Marketplace Frontend

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd /home/uravity/Desktop/shivamSir/marriageFrontend
npm install
```

### Step 2: Configure Environment
```bash
# Copy example environment file
cp .env.example .env.local

# Edit .env.local and add your values:
# - VITE_API_URL (backend URL)
# - VITE_RAZORPAY_KEY (payment gateway key)
# - VITE_CLAUDE_API_KEY (AI API key)
```

### Step 3: Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

## 📖 Project Overview

### Architecture
```
Frontend (React) ← → Backend API (Node.js)
                ↓
            MongoDB
            Redis (Cache)
            AWS S3 (Storage)
```

### Key Directories

| Directory | Purpose |
|-----------|---------|
| `src/pages/` | Page components (routes) |
| `src/components/` | Reusable UI components |
| `src/services/` | API client and endpoints |
| `src/store/` | State management (Zustand) |
| `src/utils/` | Helper functions |
| `src/index.css` | Global styles (Tailwind) |

## 🔑 Key Features Implemented

### ✅ Phase 1 - Core UI
- [x] Authentication (Login/Register)
- [x] Template Browsing with Filters
- [x] Template Detail Page
- [x] Live Editor with Preview
- [x] User Profile Management
- [x] Order History
- [x] Admin Dashboard
- [x] Admin Template Management
- [x] Admin User Management

### 🚧 Phase 2 - Backend Integration (Ready for API)
- [ ] Connect to actual backend
- [ ] Payment gateway integration
- [ ] PDF/Word generation
- [ ] Email notifications

### 📋 Phase 3 - AI Features (In Progress)
- [ ] Real-time AI suggestions
- [ ] Content generation
- [ ] Chat interface
- [ ] Auto-fill from AI

### 🎨 Phase 4 - Advanced Features
- [ ] Dark mode
- [ ] Accessibility (a11y)
- [ ] Performance optimization
- [ ] PWA support

## 🧪 Testing the App

### Test Accounts (Mock)
```
Admin:
- Email: admin@example.com
- Password: admin123

User:
- Email: user@example.com
- Password: user123
```

### Test Routes
| Route | Purpose |
|-------|---------|
| `/` | Homepage |
| `/templates` | Browse templates |
| `/templates/:id` | Template detail |
| `/editor/:id` | Template editor |
| `/login` | Login page |
| `/register` | Sign up page |
| `/profile` | User profile |
| `/orders` | Order history |
| `/admin/dashboard` | Admin dashboard |
| `/admin/templates` | Manage templates |
| `/admin/users` | Manage users |

## 🛠️ Common Tasks

### Add a New Page
1. Create component in `src/pages/YourPage.jsx`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/layout/Navbar.jsx`

### Add API Integration
1. Add service in `src/services/index.js`
2. Import in component: `import { yourService } from '../services'`
3. Call in useEffect or event handler

### Styling
- Use Tailwind classes directly in components
- Global styles in `src/index.css`
- Custom utility classes available (`.btn-primary`, `.card`, etc.)

## 📱 Responsive Design

The app is fully responsive:
- **Mobile**: Single column layout
- **Tablet**: 2-column layouts
- **Desktop**: 3+ column layouts

All components use Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`)

## 🔌 API Integration Points

The frontend expects the backend to provide:

### User Authentication
```javascript
POST /auth/register
POST /auth/login
GET /auth/me
```

### Template Management
```javascript
GET /templates
GET /templates/:id
POST /templates (admin)
PUT /templates/:id (admin)
DELETE /templates/:id (admin)
```

### Order & Payment
```javascript
POST /orders
GET /orders
POST /payments/initialize/:orderId
POST /payments/verify
```

### User Data
```javascript
GET /users/profile
PUT /users/profile
GET /users/downloads
GET /users/favorites
```

### Admin
```javascript
GET /admin/dashboard
GET /admin/users
GET /admin/orders
POST /admin/users/:id/ban
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
# Restart
npm run dev
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API Connection Issues
- Check backend is running on `http://localhost:5000`
- Verify `VITE_API_URL` in `.env.local`
- Check browser console for CORS errors

### Styling Issues
```bash
# Rebuild Tailwind
npm run build
```

## 📚 Documentation

- React Docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev

## 🎯 Next Steps

1. **Backend Setup** - Start the Node.js backend server
2. **API Testing** - Test all endpoints with Postman
3. **Integration** - Connect frontend to real backend
4. **Testing** - Write tests for components
5. **Deployment** - Deploy to production

## 📞 Support

For issues or questions:
1. Check existing GitHub issues
2. Review error messages in browser console
3. Check backend API responses
4. Contact development team

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/feature-name`
2. Make changes and test
3. Commit: `git commit -m "Add feature"`
4. Push: `git push origin feature/feature-name`
5. Create Pull Request

---

**Happy Coding! 🚀**
