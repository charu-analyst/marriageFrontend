# Frontend Development Guide

## 🎯 Project Goals

Build a comprehensive React frontend for a template marketplace where users can:
- Browse professional templates (marriage biodata, resume, cover letter)
- Customize templates in real-time with live preview
- Download templates as PDF or Word documents
- Make purchases with payment gateway
- Manage their profile and orders
- (Admin) Manage templates, users, and view analytics

---

## 📦 Installation & Setup

### 1. Install Dependencies
```bash
cd /home/uravity/Desktop/shivamSir/marriageFrontend
npm install
```

### 2. Configure Environment
```bash
# Copy example file
cp .env.example .env.local

# Edit and add:
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY=your_key_here
VITE_CLAUDE_API_KEY=your_key_here
```

### 3. Start Development Server
```bash
npm run dev
```

Visit: `http://localhost:5173`

---

## 🔧 Available Commands

### Development
```bash
npm run dev           # Start development server
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Check for linting errors
npm run lint:fix      # Fix linting errors
```

---

## 🗂️ Folder Organization

```
src/
├── components/        # Reusable UI components
├── pages/            # Page components (routes)
├── services/         # API service layer
├── store/            # State management (Zustand)
├── utils/            # Helper functions
├── App.jsx           # Main component with routing
├── main.jsx          # Entry point
└── index.css         # Global styles
```

---

## 🧩 Core Concepts

### 1. Components Structure
- **Functional Components** - All using hooks
- **Composition** - Small, reusable components
- **Props** - Type-safe prop passing
- **State** - Hooks (useState) and Zustand

### 2. Routing
- **React Router v6** - Latest version
- **Protected Routes** - Role-based access
- **URL Parameters** - For filters and pagination
- **Deep Linking** - Shareable URLs

### 3. State Management
```javascript
// Using Zustand
import { useAuthStore } from '../store';

// In component
const { user, token, login, logout } = useAuthStore();

// Update state
login(user, token);
```

### 4. API Calls
```javascript
// Using services
import { templateService } from '../services';

// In component
const response = await templateService.getAllTemplates(filters);
const templates = response.data;
```

### 5. Styling
```jsx
// Tailwind CSS classes
<div className="bg-indigo-600 text-white p-4 rounded-lg hover:bg-indigo-700">
  Styled with Tailwind
</div>

// Custom utilities (in index.css)
<button className="btn-primary">Primary Button</button>
```

---

## 📄 Component Documentation

### Layout Components

#### Navbar.jsx
```javascript
// Features:
- Logo and branding
- Navigation links
- Auth menu (login/logout)
- Mobile hamburger menu
- Role-based menu items (admin link)

// Used in: App.jsx (Layout)
```

#### Footer.jsx
```javascript
// Features:
- Company info
- Quick links
- Contact details
- Social media links
- Copyright information

// Used in: App.jsx (Layout)
```

### Feature Components

#### TemplateCard.jsx
```javascript
// Props:
- template: Template object
- isFavorite: Boolean
- onFavoriteToggle: Function

// Features:
- Preview image
- Title and description
- Category badge
- Free/Paid badge
- Price display
- View button
```

#### Modal.jsx
```javascript
// Props:
- isOpen: Boolean
- title: String
- children: React nodes
- onClose: Function
- size: 'sm' | 'md' | 'lg' | 'xl' | '2xl'

// Features:
- Backdrop overlay
- Close button
- Scrollable content
- Size variants
```

#### Loading.jsx
```javascript
// Features:
- Animated spinner
- Loading text
- Centered layout

// Used in: Pages while fetching data
```

#### AIChatAssistant.jsx
```javascript
// Features:
- Floating chat button
- Chat window (sidebar)
- Message history
- Loading states
- Send message functionality

// Used in: App.jsx (Global)
```

---

## 📄 Page Documentation

### Public Pages

#### Home.jsx
```
Routes:
- GET /

Features:
- Hero section with CTA
- Feature showcase
- Template categories
- Call-to-action section
```

#### Login.jsx
```
Routes:
- GET /login

Features:
- Email input
- Password input
- Remember me checkbox
- Sign up link
- Submit button
```

#### Register.jsx
```
Routes:
- GET /register

Features:
- Name input
- Email input
- Password input
- Confirm password
- Terms agreement
- Sign in link
```

#### Templates.jsx
```
Routes:
- GET /templates?search=...&category=...&type=...

Features:
- Search bar
- Category filters
- Type filters (free/paid)
- Template grid
- Pagination ready
```

#### TemplateDetail.jsx
```
Routes:
- GET /templates/:id

Features:
- Template preview
- Full description
- Pricing display
- Features list
- Purchase button
- Customize button
- Favorite button
```

### Protected Pages

#### Editor.jsx
```
Routes:
- GET /editor/:id (Protected)

Features:
- Left sidebar: Input form
- Right side: Live preview
- Real-time data binding
- Save button
- Download button
- Support for arrays (skills, experience)
```

#### Orders.jsx
```
Routes:
- GET /orders (Protected)

Features:
- Order list table
- Status badges
- Order details
- Download button
- View details
```

#### Profile.jsx
```
Routes:
- GET /profile (Protected)

Features:
- User avatar
- Profile info display
- Edit mode toggle
- Save changes
- Account type display
- Quick links to templates and orders
```

### Admin Pages

#### Dashboard.jsx
```
Routes:
- GET /admin/dashboard (Protected - Admin only)

Features:
- Total users card
- Total orders card
- Total downloads card
- Revenue card
- Recent activity
- Quick action links
```

#### Templates.jsx
```
Routes:
- GET /admin/templates (Protected - Admin only)

Features:
- Templates table
- Add button
- Edit button
- Delete button
- Create/Edit modal
- Filter by category
```

#### Users.jsx
```
Routes:
- GET /admin/users (Protected - Admin only)

Features:
- Users table
- Search functionality
- Ban/Unban button
- Status display
- User statistics
- Filter by role
```

---

## 🔑 State Management Guide

### useAuthStore
```javascript
import { useAuthStore } from '../store';

// Access state
const { user, token, isAuthenticated, role } = useAuthStore();

// Update state
useAuthStore.setState({ user: newUser });

// Use actions
const { login, logout, setUser } = useAuthStore();
login(user, token);
logout();
setUser(updatedUser);
```

### useTemplateStore
```javascript
import { useTemplateStore } from '../store';

// Access state
const { templates, favorites, customizations } = useTemplateStore();

// Use actions
const { setTemplates, addFavorite, removeFavorite, saveCustomization } = useTemplateStore();
saveCustomization(templateId, formData);
```

### useOrderStore
```javascript
import { useOrderStore } from '../store';

// Access state
const { orders, currentOrder } = useOrderStore();

// Use actions
const { setOrders, setCurrentOrder, addOrder } = useOrderStore();
```

---

## 🌐 API Service Usage

```javascript
import { templateService, authService, orderService, userService, adminService } from '../services';

// Auth
await authService.register(userData);
await authService.login(credentials);
await authService.logout();

// Templates
await templateService.getAllTemplates(filters);
await templateService.getTemplateById(id);
await templateService.createTemplate(data);
await templateService.updateTemplate(id, data);
await templateService.deleteTemplate(id);

// Orders
await orderService.createOrder(templateId);
await orderService.getOrders();
await orderService.getOrderById(id);

// Users
await userService.getProfile();
await userService.updateProfile(data);
await userService.getFavorites();

// Admin
await adminService.getDashboardStats();
await adminService.getUsers(page);
await adminService.banUser(userId);
```

---

## 🎨 Styling Guide

### Tailwind Classes Used
```
Colors:
- bg-indigo-600, bg-indigo-700 (primary)
- bg-purple-600 (secondary)
- bg-green-600 (success)
- bg-red-600 (danger)
- bg-yellow-600 (warning)
- bg-blue-600 (info)

Sizing:
- p-4, p-6, p-8 (padding)
- m-4, m-6, m-8 (margin)
- w-full, w-1/2, w-1/3 (width)
- h-screen, h-96 (height)

Layout:
- flex, grid (display)
- justify-center, items-center (alignment)
- space-x-4, space-y-4 (spacing children)

Typography:
- text-xl, text-2xl, text-3xl (font sizes)
- font-bold, font-medium, font-semibold (weights)
- text-gray-900, text-gray-600 (text colors)

Responsive:
- sm:, md:, lg:, xl: (breakpoints)
- hidden, block, md:flex (responsive display)

Interactive:
- hover:, focus:, active:, disabled: (pseudo-states)
- group-hover: (parent hover)
- transition (smooth changes)
```

### Custom Classes (in index.css)
```css
.btn-primary    /* Primary button */
.btn-secondary  /* Secondary button */
.btn-outline    /* Outline button */
.input-field    /* Form input */
.card           /* Card component */
.badge          /* Badge component */
.badge-success  /* Success badge */
.badge-error    /* Error badge */
.badge-warning  /* Warning badge */
.badge-info     /* Info badge */
```

---

## 📋 Form Patterns

### Simple Input
```jsx
const [value, setValue] = useState('');

<input
  type="text"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  className="input-field"
/>
```

### Form with Multiple Fields
```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

<input
  type="text"
  name="name"
  value={formData.name}
  onChange={handleChange}
/>
```

### Array Fields
```jsx
const [items, setItems] = useState([]);

const handleAddItem = () => {
  setItems([...items, {}]);
};

const handleItemChange = (index, field, value) => {
  const updated = [...items];
  updated[index] = { ...updated[index], [field]: value };
  setItems(updated);
};

const handleRemoveItem = (index) => {
  setItems(items.filter((_, i) => i !== index));
};
```

---

## 🔐 Protected Routes Implementation

```jsx
// In App.jsx
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, role } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Usage
<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
```

---

## 💡 Best Practices

### Component Organization
```
✅ One component per file
✅ Clear, descriptive names
✅ Prop documentation
✅ Reusable and composable
✅ Separated concerns
```

### State Management
```
✅ Use Zustand for global state
✅ Use useState for local state
✅ Keep store lean and focused
✅ Persist important data
```

### API Integration
```
✅ Use service layer
✅ Error handling with try-catch
✅ Loading states
✅ Toast notifications
✅ Request caching where applicable
```

### Performance
```
✅ Avoid re-renders
✅ Use React.memo for expensive components
✅ Lazy load routes
✅ Optimize images
✅ Debounce API calls
```

### Accessibility
```
✅ Semantic HTML
✅ ARIA labels
✅ Keyboard navigation
✅ Color contrast
✅ Alt text for images
```

---

## 🐛 Common Issues & Solutions

### Issue: API calls not working
```javascript
// Solution: Check
1. Backend is running on port 5000
2. VITE_API_URL is correct in .env.local
3. Check browser console for errors
4. Verify CORS configuration
```

### Issue: Styles not applying
```javascript
// Solution:
1. Check Tailwind classes are correct
2. Run: npm run build
3. Check index.css is imported
4. Clear browser cache
```

### Issue: Authentication not persisting
```javascript
// Solution:
1. Check token is stored in localStorage
2. Verify interceptor is adding token
3. Check useAuthStore persistence
4. Clear localStorage and re-login
```

---

## 📞 Getting Help

1. **Check Docs**: README.md, QUICKSTART.md, ARCHITECTURE.md
2. **Browser Console**: Check for errors
3. **Network Tab**: Check API responses
4. **React DevTools**: Inspect component state
5. **Zustand DevTools**: Check store state

---

## 🎓 Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)
- [Zustand](https://github.com/pmndrs/zustand)

---

**Happy Coding! 🚀**
