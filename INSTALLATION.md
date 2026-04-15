# Installation & Startup Guide

## 🚀 Quick Start (2 Minutes)

### 1. Install Dependencies
```bash
cd /home/uravity/Desktop/shivamSir/marriageFrontend
npm install
```

### 2. Setup Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY=your_razorpay_key_here
VITE_CLAUDE_API_KEY=your_claude_api_key_here
```

### 3. Start Development Server
```bash
npm run dev
```

Visit: **http://localhost:5173**

---

## 📋 Requirements

- **Node.js:** 16.0.0 or higher
- **npm:** 7.0.0 or higher
- **Backend API:** Running on http://localhost:5000
- **Modern Browser:** Chrome, Firefox, Safari, or Edge

---

## 🔧 Installation Steps (Detailed)

### Step 1: Prerequisites Check
```bash
# Check Node version
node --version  # Should be v16+

# Check npm version
npm --version   # Should be v7+
```

### Step 2: Navigate to Project
```bash
cd /home/uravity/Desktop/shivamSir/marriageFrontend
```

### Step 3: Install Dependencies
```bash
npm install
```

**Expected Output:**
```
added XXX packages in Xs
```

### Step 4: Configure Environment
```bash
# Copy environment template
cp .env.example .env.local

# Edit the file
nano .env.local  # or use your preferred editor
```

**Update these values:**
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)
- `VITE_RAZORPAY_KEY` - Your Razorpay key
- `VITE_CLAUDE_API_KEY` - Your Claude API key

### Step 5: Start Development Server
```bash
npm run dev
```

**Expected Output:**
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 6: Open Browser
Visit: `http://localhost:5173`

You should see the homepage!

---

## 📁 Project Structure After Installation

```
marriageFrontend/
├── node_modules/           # Dependencies (created by npm install)
├── dist/                   # Build output (created by npm run build)
├── src/                    # Source code
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── services/          # API service layer
│   ├── store/             # State management
│   ├── utils/             # Helper functions
│   ├── App.jsx            # Main component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies manifest
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── .env.local             # Environment variables
├── README.md              # Documentation
└── ...other docs
```

---

## 🎯 Common Commands

### Development
```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Check for errors
npm run lint:fix         # Fix linting errors
```

### Useful npm Commands
```bash
npm install package-name       # Install specific package
npm update                      # Update dependencies
npm install --legacy-peer-deps # If dependency conflicts occur
```

---

## 🔐 Environment Variables Explained

```env
# Backend API URL
# Points to your Node.js backend server
VITE_API_URL=http://localhost:5000/api

# Razorpay Payment Gateway Key
# Get from: https://dashboard.razorpay.com
VITE_RAZORPAY_KEY=your_razorpay_key_here

# Claude API Key for AI Features
# Get from: https://console.anthropic.com
VITE_CLAUDE_API_KEY=your_claude_api_key_here
```

---

## 🧪 Test the Installation

### 1. Check Home Page
Visit: `http://localhost:5173/`

You should see a beautiful hero section with "Professional Templates Made Easy" heading.

### 2. Try Navigation
- Click "Explore Templates" → Should go to `/templates`
- Click "Get Started Free" → Should go to `/register`

### 3. Try Authentication
- Go to `/register` and fill the form (mock)
- Should show error or success message

---

## 🐛 Troubleshooting

### Issue: Port 5173 Already in Use
```bash
# Find process using port 5173
lsof -ti:5173 | xargs kill -9

# Start again
npm run dev
```

### Issue: Dependencies Won't Install
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# If still fails, try:
npm install --legacy-peer-deps
```

### Issue: API Connection Error
```
Error: Failed to fetch from http://localhost:5000/api
```

**Solution:**
1. Verify backend is running: `http://localhost:5000`
2. Check VITE_API_URL in `.env.local`
3. Check CORS is enabled on backend
4. Open browser DevTools → Network tab → Check requests

### Issue: Blank Page or Styling Not Working
```bash
# Clear browser cache
# Press: Ctrl+Shift+Delete (Chrome) or Cmd+Shift+Delete (Mac)

# Or rebuild:
npm run build
npm run preview
```

### Issue: Module Not Found
```
Error: Cannot find module 'react'
```

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🚀 Production Build

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

### Test Production Build
```bash
npm run preview
```

Visit: `http://localhost:5173` to test the production build.

### Deploy to Production
```bash
# Copy dist/ folder to your server or CDN
# Example: Vercel, Netlify, AWS S3, etc.
```

---

## 📱 Testing the App

### Test User Features
1. Go to `/register` - Create account
2. Go to `/login` - Login
3. Go to `/templates` - Browse templates
4. Click template → Go to detail page
5. Click "Customize Template" → Go to editor
6. Fill form → See live preview
7. Click "Download" → Download template

### Test Admin Features
1. Login as admin
2. Click "Admin" in navbar
3. Go to `/admin/dashboard` - See statistics
4. Go to `/admin/templates` - Manage templates
5. Go to `/admin/users` - Manage users

---

## 💡 Next Steps After Installation

1. **Check Backend API**: Ensure backend is running
2. **Test API Endpoints**: Use Postman to test backend
3. **Connect Frontend to Backend**: Update API calls
4. **Run Integration Tests**: Test end-to-end flows
5. **Deploy**: Build and deploy to production

---

## 📖 Documentation Links

After installation, check out:

- **[README.md](./README.md)** - Project overview
- **[QUICKSTART.md](./QUICKSTART.md)** - Quick reference
- **[DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)** - Development guide
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Complete features list

---

## ✅ Installation Checklist

- [ ] Node.js 16+ installed
- [ ] npm 7+ installed
- [ ] Project folder navigated
- [ ] Dependencies installed (npm install)
- [ ] Environment file created (.env.local)
- [ ] Environment variables filled
- [ ] Dev server started (npm run dev)
- [ ] Browser opened (http://localhost:5173)
- [ ] Home page visible
- [ ] Navigation working
- [ ] Documentation reviewed

---

## 🎓 Getting Help

If you encounter issues:

1. **Check Terminal Output** - Error messages are usually helpful
2. **Check Browser Console** - Press F12 → Console tab
3. **Check Network Tab** - See API requests
4. **Read Documentation** - Check README.md, QUICKSTART.md
5. **Search Error** - Google the error message
6. **Contact Support** - Ask development team

---

## 📞 Support

**For issues:**
- Check existing documentation
- Review error messages
- Check browser console
- Contact development team

**Common Issues:**
- Port already in use → Kill process and restart
- Dependencies not installing → Clear cache and reinstall
- API not connecting → Check backend is running
- Styles not applying → Clear browser cache

---

## 🎉 You're All Set!

Your Template Marketplace Frontend is ready to use!

**Quick recap:**
```bash
cd /home/uravity/Desktop/shivamSir/marriageFrontend
npm install
npm run dev
# Visit http://localhost:5173
```

Happy coding! 🚀

---

**Last Updated:** April 7, 2026  
**Version:** 1.0.0  
**Status:** Ready to Use
