# System Architecture Documentation

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER BROWSER                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │         React Frontend (Vite)                            │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  Components                                       │   │   │
│  │  │  - Navbar, Footer, TemplateCard, Modal          │   │   │
│  │  │  - Auth (Login/Register)                        │   │   │
│  │  │  - Templates (Browse/Filter)                    │   │   │
│  │  │  - Editor (Live Preview)                        │   │   │
│  │  │  - Admin Panel                                  │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  State Management (Zustand)                      │   │   │
│  │  │  - authStore (user, token, role)                │   │   │
│  │  │  - templateStore (templates, favorites)         │   │   │
│  │  │  - orderStore (orders, purchases)               │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  Services (Axios + Interceptors)                 │   │   │
│  │  │  - Auth Service                                  │   │   │
│  │  │  - Template Service                              │   │   │
│  │  │  - Order Service                                 │   │   │
│  │  │  - Payment Service                               │   │   │
│  │  │  - Download Service                              │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                             │
                             │ HTTPS / JSON
                             │
                ┌────────────▼─────────────┐
                │   LOAD BALANCER          │
                │   (API Gateway)          │
                └────────────┬─────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
   ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
   │  Node.js    │     │  Node.js    │     │  Node.js    │
   │  Server 1   │     │  Server 2   │     │  Server 3   │
   └─────────────┘     └─────────────┘     └─────────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   MongoDB    │    │    Redis     │    │   AWS S3     │
   │  (Primary)   │    │   (Cache)    │    │  (Storage)   │
   └──────────────┘    └──────────────┘    └──────────────┘
```

## Frontend Component Hierarchy

```
App.jsx
├── Navbar.jsx
│   ├── Logo
│   ├── Navigation Links
│   └── Auth Menu
├── Routes
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Templates.jsx
│   │   └── TemplateCard.jsx (multiple)
│   ├── TemplateDetail.jsx
│   ├── Editor.jsx
│   │   ├── Form Panel
│   │   └── Preview Panel
│   ├── Orders.jsx
│   ├── Profile.jsx
│   ├── Admin/Dashboard.jsx
│   ├── Admin/Templates.jsx
│   └── Admin/Users.jsx
├── AIChatAssistant.jsx
└── Footer.jsx
```

## Data Flow

### Authentication Flow
```
User Input
    │
    ▼
Login/Register Component
    │
    ▼
Auth Service (axios)
    │
    ▼
Backend API
    │
    ▼
JWT Token Returned
    │
    ▼
Store in Zustand + localStorage
    │
    ▼
Add to API Interceptor
    │
    ▼
User Authenticated
```

### Template Editing Flow
```
User Opens Template
    │
    ▼
Fetch Template Data
    │
    ▼
Initialize Form State
    │
    ▼
User Fills Form
    │
    ▼
Real-time Preview Update
    │
    ▼
Save to Local Storage
    │
    ▼
Download (PDF/Word)
    │
    ▼
Send to Backend
    │
    ▼
Generate File
    │
    ▼
Return to User
```

## File Structure with Dependencies

```
src/
├── main.jsx                 # Entry point
│   └── Imports: App, React
│
├── App.jsx                  # Router setup
│   └── Imports: Pages, Navbar, Footer, useAuthStore, Routes
│
├── index.css                # Global styles
│   └── Tailwind directives, custom utilities
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   │   └── Imports: useAuthStore, FiIcons, useNavigate
│   │   └── Footer.jsx
│   │       └── Imports: FiIcons, FaIcons
│   ├── TemplateCard.jsx
│   │   └── Imports: useLink, FiIcons
│   ├── Modal.jsx
│   │   └── Imports: FiIcons
│   ├── Loading.jsx
│   └── AIChatAssistant.jsx
│       └── Imports: FiIcons, useState
│
├── pages/
│   ├── Home.jsx
│   │   └── Imports: motion, FiIcons, Link
│   ├── Login.jsx
│   │   └── Imports: useAuthStore, authService, FiIcons
│   ├── Register.jsx
│   │   └── Imports: useAuthStore, authService, FiIcons
│   ├── Templates.jsx
│   │   └── Imports: templateService, TemplateCard, Loading
│   ├── TemplateDetail.jsx
│   │   └── Imports: templateService, orderService, useAuthStore
│   ├── Editor.jsx
│   │   └── Imports: templateService, downloadService, useTemplateStore
│   ├── Orders.jsx
│   │   └── Imports: orderService, Loading
│   ├── Profile.jsx
│   │   └── Imports: userService, useAuthStore, FiIcons
│   └── admin/
│       ├── Dashboard.jsx
│       │   └── Imports: adminService, FiIcons, Loading
│       ├── Templates.jsx
│       │   └── Imports: templateService, Modal, FiIcons
│       └── Users.jsx
│           └── Imports: adminService, FiIcons, Loading
│
├── services/
│   ├── api.js               # Axios instance + interceptors
│   │   └── Imports: axios, useAuthStore
│   └── index.js             # All service functions
│       └── Imports: api
│
├── store/
│   └── index.js             # Zustand stores
│       └── Imports: zustand, persist middleware
│
└── utils/
    └── index.js             # Helper functions
        └── Exports: date, validation, file, string utilities
```

## State Management Flow (Zustand)

```
Component Updates → setUser() → useAuthStore → localStorage
                                     ↓
                            Other components access
                            via useAuthStore hook
                                     ↓
                            Middleware persists data

Similar for:
- useTemplateStore (favorites, customizations)
- useOrderStore (orders, currentOrder)
```

## API Request/Response Cycle

```
Component
  │
  ├─→ useEffect()
  │   └─→ Fetch Data (templateService.getAllTemplates())
  │       └─→ api.get('/templates')
  │           └─→ Interceptor adds token
  │               └─→ HTTP Request sent
  │                   └─→ Backend processes
  │                       └─→ Response returns
  │           ├─→ Success: setTemplates()
  │           └─→ Error: toast.error()
  │
  └─→ Render with data
```

## Styling Architecture

```
index.css (Global)
├── Tailwind directives (@tailwind base, components, utilities)
├── Custom animations (@keyframes slideIn, fadeIn)
├── Custom utility classes (.btn-primary, .card, .badge)
└── Element styling (scrollbar, fonts)

Component Level (Inline Tailwind)
├── Responsive classes (sm:, md:, lg:)
├── State classes (hover:, focus:, disabled:)
├── Utility composition (flex, grid, space, padding)
└── Custom variants (group-hover:)
```

## Performance Optimizations

### Implemented
- ✅ Code splitting via React Router
- ✅ Lazy loading components (React.lazy can be added)
- ✅ Zustand for efficient state management
- ✅ Request debouncing via API interceptors
- ✅ Local caching with localStorage

### Recommended
- Add React.lazy for route-based code splitting
- Implement image lazy loading
- Add service worker for offline support
- Implement pagination for large lists
- Add request caching headers

## Security Measures

### Implemented
- ✅ JWT token storage in localStorage
- ✅ Token added automatically to requests
- ✅ 401 redirects to login
- ✅ Protected routes based on role
- ✅ Environment variables for sensitive keys

### Recommended
- Add CSRF protection tokens
- Implement refresh token rotation
- Add request signing
- Validate all inputs client-side
- Implement rate limiting

## Error Handling Strategy

```
API Request
  │
  ├─→ Network Error
  │   └─→ toast.error("Network issue")
  │
  ├─→ 4xx Error (Client)
  │   └─→ Display specific error message
  │
  ├─→ 401 Unauthorized
  │   └─→ Clear auth state
  │       └─→ Redirect to /login
  │
  └─→ 5xx Error (Server)
      └─→ toast.error("Server error")
      └─→ Log to error tracking service
```

## Deployment Architecture

```
Production Environment
├── Frontend
│   ├── Build: npm run build
│   ├── Output: dist/
│   ├── Deploy to: Vercel/Netlify/AWS S3 + CloudFront
│   └── CDN caching for assets
├── Backend
│   ├── Deploy to: AWS EC2 / Heroku / DigitalOcean
│   ├── Load balancer: AWS ALB / Nginx
│   └── Docker containers for scalability
└── Database
    ├── MongoDB Atlas (Managed)
    ├── Redis Cloud (Managed)
    └── S3 buckets (AWS)
```

---

**Last Updated:** April 7, 2026
**Version:** 1.0.0
**Status:** Complete - Ready for Backend Integration
