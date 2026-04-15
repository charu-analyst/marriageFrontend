# Template Marketplace - React Frontend

A comprehensive React frontend for a template marketplace platform featuring marriage biodata, resume, and cover letter templates with AI-powered customization and download capabilities.

## 🚀 Features

### User Features
- **Authentication** - Secure login/register with JWT
- **Template Browsing** - Browse, search, and filter templates
- **Live Editor** - Real-time template customization with live preview
- **Multiple Formats** - Download as PDF or Word document
- **Payment Integration** - Razorpay payment gateway for paid templates
- **Favorites** - Save favorite templates
- **Order History** - View purchase history and downloads
- **Profile Management** - Update personal information

### Admin Features
- **Dashboard** - Analytics and statistics
- **Template Management** - Create, edit, delete templates
- **User Management** - View, search, and ban users
- **Order Management** - Monitor purchases
- **Analytics** - Revenue, downloads, and user metrics

## 📋 Tech Stack

- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Zustand** - State management
- **React Hot Toast** - Notifications
- **Framer Motion** - Animations
- **html2canvas & jsPDF** - PDF generation
- **docx** - Word document generation

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx         # Navigation bar
│   │   └── Footer.jsx         # Footer
│   ├── TemplateCard.jsx       # Template preview card
│   ├── Modal.jsx              # Reusable modal component
│   └── Loading.jsx            # Loading spinner
├── pages/
│   ├── Home.jsx               # Landing page
│   ├── Login.jsx              # Login page
│   ├── Register.jsx           # Registration page
│   ├── Templates.jsx          # Template listing & search
│   ├── TemplateDetail.jsx     # Template details
│   ├── Editor.jsx             # Template editor with live preview
│   ├── Orders.jsx             # Order history
│   ├── Profile.jsx            # User profile
│   └── admin/
│       ├── Dashboard.jsx      # Admin dashboard
│       ├── Templates.jsx      # Admin template management
│       └── Users.jsx          # Admin user management
├── services/
│   ├── api.js                 # Axios instance with interceptors
│   └── index.js               # API endpoints
├── store/
│   └── index.js               # Zustand stores (auth, templates, orders)
├── App.jsx                    # Main app component with routes
├── main.jsx                   # React entry point
└── index.css                  # Global styles
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn
- Backend API running on `http://localhost:5000`

### Steps

1. **Clone the repository**
```bash
cd /home/uravity/Desktop/shivamSir/marriageFrontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env.local
```

4. **Update .env.local with your values**
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY=your_razorpay_key
VITE_CLAUDE_API_KEY=your_claude_key
```

5. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

## 🎨 Components Overview

### Layout Components
- **Navbar** - Responsive navigation with auth menu
- **Footer** - Footer with links and social media

### Core Components
- **TemplateCard** - Displays template preview with pricing
- **Modal** - Reusable modal dialog
- **Loading** - Loading spinner animation

### Pages

#### Public Pages
- **Home** - Landing page with hero section and feature showcase
- **Login** - User authentication
- **Register** - New user registration
- **Templates** - Browse templates with filters and search
- **TemplateDetail** - Template details and preview

#### Protected Pages
- **Editor** - Live template editor with form and preview
- **Orders** - Purchase history
- **Profile** - User profile and settings

#### Admin Pages
- **Dashboard** - Admin statistics and quick actions
- **Templates** - Manage template library
- **Users** - Manage users

## 🔐 Authentication Flow

1. User registers with email and password
2. Backend validates and creates user
3. JWT token returned and stored in localStorage
4. Token automatically added to API requests via interceptor
5. On 401 error, user redirected to login
6. Role-based access control via protected routes

## 📦 State Management (Zustand)

### useAuthStore
- `user` - Current user object
- `token` - JWT token
- `isAuthenticated` - Auth status
- `role` - User role (user/admin)
- `login()` - Set user and token
- `logout()` - Clear auth state

### useTemplateStore
- `templates` - All templates
- `favorites` - Favorite template IDs
- `customizations` - Saved customizations
- `saveCustomization()` - Save template customization

### useOrderStore
- `orders` - User orders
- `currentOrder` - Active order
- `setOrders()` - Update orders
- `addOrder()` - Add new order

## 🌐 API Integration

All API calls are made through the service layer in `src/services/`:

```javascript
// Example usage
import { templateService } from '../services';

// Get all templates
const response = await templateService.getAllTemplates(filters);

// Create order
const response = await orderService.createOrder(templateId);

// Download template
const response = await downloadService.downloadTemplate(id, 'pdf');
```

## 🎯 Key Features Implementation

### Live Template Editor
- Form inputs on the left sidebar
- Real-time preview on the right
- State-driven data binding
- Support for complex data structures (arrays)

### Template Filtering
- Search by title/description
- Filter by category
- Filter by type (free/paid)
- URL parameters for bookmarking

### Payment Flow
1. User clicks "Purchase"
2. Order created via API
3. Razorpay checkout modal opens
4. Payment verification
5. Template access granted

### Download Functionality
- PDF export using html2canvas
- Word export using docxtemplater
- Email-based file retrieval
- Supports customized data merge

## 🚨 Error Handling

- Toast notifications for user feedback
- Try-catch blocks in all async operations
- Automatic 401 redirect on auth failure
- Graceful fallbacks for missing data

## 🔄 Future Enhancements

- [ ] AI-powered template generation (Claude API integration)
- [ ] Real-time chat for template suggestions
- [ ] Advanced search with NLP
- [ ] Social sharing features
- [ ] Template version history
- [ ] Collaborative editing
- [ ] Mobile app (React Native)
- [ ] Dark mode support
- [ ] Accessibility improvements
- [ ] Performance optimizations

## 📚 API Endpoints Expected

The frontend expects the following backend endpoints:

### Auth
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user

### Templates
- `GET /templates` - Get all templates
- `GET /templates/:id` - Get template by ID
- `POST /templates` - Create template (admin)
- `PUT /templates/:id` - Update template (admin)
- `DELETE /templates/:id` - Delete template (admin)

### Orders
- `POST /orders` - Create order
- `GET /orders` - Get user orders
- `GET /orders/:id` - Get order details

### Downloads
- `GET /downloads/:templateId` - Download template

### Admin
- `GET /admin/dashboard` - Dashboard stats
- `GET /admin/users` - Get users
- `GET /admin/orders` - Get all orders

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For issues or questions, contact the development team.

## 🔗 Related Repositories

- Backend: `/marriageBackend`
- Mobile App: `/marriageMobileApp` (React Native)

---

**Last Updated:** April 7, 2026

**Status:** Development Phase 1 - Core UI Complete
