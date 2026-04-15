# Backend Integration Guide

## ✅ Integration Complete

Your frontend is now configured to work with your backend running on **http://localhost:8046**

---

## 🔧 Configuration Updates Made

### 1. **API Service Updated** (`src/services/index.js`)
- ✅ Updated auth endpoints to match your backend
- ✅ `/auth/register` → `/auth/signup`
- ✅ `/auth/login` → `/auth/login`
- ✅ Both methods now point to correct backend endpoints

### 2. **API Configuration** (`src/services/api.js`)
- ✅ Base URL changed to: `http://localhost:8046/api/v1`
- ✅ Automatically uses `VITE_API_URL` from `.env.local` if set
- ✅ JWT token auto-injection still works
- ✅ 401 error handling still active

### 3. **Vite Proxy** (`vite.config.js`)
- ✅ Updated to proxy to: `http://localhost:8046`
- ✅ Preserves `/api/v1` path

### 4. **Environment File** (`.env.example`)
- ✅ Updated default API URL

---

## 🚀 Quick Start

### Step 1: Setup Environment
```bash
# Copy the example environment file
cp .env.example .env.local

# Update the .env.local if needed (defaults to http://localhost:8046/api/v1)
VITE_API_URL=http://localhost:8046/api/v1
```

### Step 2: Start Backend
Make sure your backend is running on port 8046:
```bash
# In your backend folder
npm run dev
# Backend should be at: http://localhost:8046
```

### Step 3: Start Frontend
```bash
# In the marriageFrontend folder
npm run dev
# Frontend will be at: http://localhost:5173 or http://localhost:5174
```

### Step 4: Test Integration
1. Open frontend: `http://localhost:5174` (or 5173)
2. Go to Register page: `/register`
3. Fill in registration form
4. Should call: `POST http://localhost:8046/api/v1/auth/signup`
5. If successful, redirected to `/templates`

---

## 📋 API Endpoints Configured

### Auth Endpoints (Integrated)
```
POST   /auth/signup      ← Register new user
POST   /auth/login       ← Login user
GET    /auth/me          ← Get current user
POST   /auth/refresh     ← Refresh token
```

### Expected Response Format

**Registration Response:**
```json
{
  "data": {
    "user": {
      "_id": "user123",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Login Response:**
```json
{
  "data": {
    "user": {
      "_id": "user123",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

## 🔐 Authentication Flow

1. **User registers/logs in** on frontend
2. **Frontend calls** `/auth/signup` or `/auth/login`
3. **Backend returns** user data + JWT token
4. **Frontend stores** token in Zustand store (with localStorage persistence)
5. **Subsequent requests** include `Authorization: Bearer {token}` header
6. **Token auto-injection** happens via axios interceptor in `src/services/api.js`

---

## ✨ Token Management

### Auto-Injection
All requests automatically include token:
```javascript
// Happens automatically via interceptor
headers: {
  Authorization: `Bearer ${token}`
}
```

### 401 Error Handling
If token expires:
```javascript
// Automatic handling in api.js
1. Clear auth store
2. Redirect to login
3. Show "Session expired" message
```

### Manual Token Access
```javascript
import { useAuthStore } from './store/index';

const token = useAuthStore((state) => state.token);
const user = useAuthStore((state) => state.user);
const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
```

---

## 🧪 Testing the Integration

### Test 1: Register New User
```bash
curl -X POST http://localhost:8046/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Test 2: Login
```bash
curl -X POST http://localhost:8046/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Test 3: Get Current User (with token)
```bash
curl -X GET http://localhost:8046/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📁 Files Modified

```
✅ src/services/index.js        - Auth endpoints updated
✅ src/services/api.js          - Base URL updated to 8046
✅ vite.config.js               - Proxy updated to 8046
✅ .env.example                 - API URL updated
```

---

## 🔄 Complete Auth Flow Diagram

```
User fills registration form
        ↓
User clicks "Register"
        ↓
Frontend validates form
        ↓
authService.register(userData)
        ↓
POST /auth/signup to http://localhost:8046/api/v1
        ↓
Backend validates & creates user
        ↓
Returns: { user, token }
        ↓
Frontend stores in Zustand + localStorage
        ↓
useAuthStore.login(user, token)
        ↓
Redirect to /templates
        ↓
✅ LOGGED IN!
```

---

## ⚠️ Troubleshooting

### Error: "Failed to fetch from backend"
**Solution:** Check if backend is running on 8046
```bash
# Check if backend is running
lsof -i :8046
# If not, start it: npm run dev
```

### Error: "CORS error"
**Solution:** Your backend should handle CORS for http://localhost:5173/5174
```javascript
// In your backend (probably already configured)
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  credentials: true
}));
```

### Error: "Invalid token format"
**Solution:** Ensure backend returns JWT token in response.data.token
```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs..." ← Must be here
  }
}
```

### Error: "User not found after login"
**Solution:** Ensure backend returns user object in response.data.user
```json
{
  "data": {
    "user": {
      "_id": "...",
      "name": "...",
      "email": "...",
      "role": "..."
    }
  }
}
```

---

## 📚 Next Steps

### Phase 1: Test Core Auth (Now)
- [ ] Register a new user
- [ ] Login with credentials
- [ ] Verify token is stored
- [ ] Check localStorage has token

### Phase 2: Test Protected Routes
- [ ] Go to `/profile` (should work if logged in)
- [ ] Go to `/editor/template-id` (should work if logged in)
- [ ] Go to `/admin/dashboard` (should work if admin user)
- [ ] Logout and try protected route (should redirect to login)

### Phase 3: Connect Other Endpoints
- [ ] Update `/templates` endpoints
- [ ] Update `/orders` endpoints
- [ ] Update `/admin` endpoints
- [ ] Update `/payments` endpoints

---

## 🎯 Auth Pages Location

- **Register:** http://localhost:5174/register
- **Login:** http://localhost:5174/login
- **Dashboard:** http://localhost:5174/templates (after login)

---

## 📞 Common Integration Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| 404 on signup | Endpoint mismatch | Check backend has `/auth/signup` |
| 401 on login | Invalid credentials | Check user exists in backend |
| Token not stored | Store issue | Check localStorage in DevTools |
| Protected routes not working | Auth state not set | Check token is in localStorage |
| CORS error | Backend CORS config | Add frontend URL to CORS origins |

---

## ✅ Integration Checklist

- [x] API base URL updated to http://localhost:8046/api/v1
- [x] Auth endpoints updated (/auth/signup, /auth/login)
- [x] Vite proxy updated
- [x] Environment file updated
- [x] Token auto-injection still works
- [x] Error handling still works
- [x] Both Login and Register pages ready
- [x] Protected routes configured
- [ ] Test with actual backend
- [ ] Verify all endpoints work
- [ ] Test token refresh flow
- [ ] Test logout flow

---

## 🚀 Ready to Go!

Your frontend is now fully configured to work with your backend at `http://localhost:8046`. 

Just make sure:
1. ✅ Backend is running on port 8046
2. ✅ Environment file is set up (or use defaults)
3. ✅ Frontend is running on 5173/5174
4. ✅ Test registration and login

**Happy coding!** 🎉

---

**Last Updated:** April 7, 2026  
**Status:** Ready for Backend Integration ✅  
**Frontend API Base:** http://localhost:8046/api/v1
