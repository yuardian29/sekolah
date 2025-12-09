# Netlify Deployment + Environment Variables Setup Guide

## 📋 Complete Checklist

- [x] Frontend files created (HTML/CSS/JS)
- [x] Backend API server created (server.js)
- [x] Database scripts created
- [x] Netlify configuration created (netlify.toml)
- [x] Build verification script created (build.js)
- [x] Configuration system created (js/config.js)
- [x] Environment variables template created (.env.example)
- [ ] **Test locally with build script**
- [ ] **Deploy backend to Render/Railway/Fly.io**
- [ ] **Deploy frontend to Netlify**
- [ ] Test end-to-end connection

---

## 🚀 Step 1: Test Locally

### 1.1 Run Build Script

```bash
npm run build
```

Expected output:
```
✅ Frontend build verification
✅ All required files present
✅ .buildinfo.json created
```

### 1.2 Start Backend (Terminal 1)

```bash
npm start
```

Expected output:
```
🔌 ApiConnector initialized
📍 API Base URL: http://localhost:3000
✅ Backend server running on port 3000
```

### 1.3 Open in Browser (Terminal 2)

```bash
# For macOS
open index.html

# Or use Python
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

Login with demo credentials:
- **Admin:** username: `admin`, password: `admin123`
- **Teacher:** NIP: `123456789`, password: `guru123`
- **Student:** NIS: `0001`, password: `password123`

### 1.4 Check Browser Console

```javascript
// You should see:
🔧 Environment: development
🌐 API URL: http://localhost:3000
💾 Using LocalStorage: true
```

---

## ☁️ Step 2: Deploy Backend to Cloud

Choose ONE of these options:

### Option A: Deploy to Render.com (RECOMMENDED)

1. **Create Account**
   - Visit https://render.com
   - Sign up with GitHub

2. **Connect Repository**
   - Click "New +" > "Web Service"
   - Connect your GitHub repository
   - Branch: `main`

3. **Configure Service**
   - **Name:** school-management-api
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free (sleeps after 15 min inactivity)

4. **Add Environment Variables**
   Click "Environment" and add:
   ```
   COUCHBASE_HOST=svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com
   COUCHBASE_USERNAME=sd_mudel
   COUCHBASE_PASSWORD=Dari29$$$
   COUCHBASE_BUCKET=sd-mudel
   PORT=3000
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (2-3 minutes)
   - Your API URL: `https://school-management-api.onrender.com`

### Option B: Deploy to Railway.app

1. Visit https://railway.app
2. Click "Create New Project" > "Deploy from GitHub"
3. Select your repository
4. Configure same environment variables as Render
5. API URL: `https://your-project.railway.app`

### Option C: Deploy to Fly.io

1. Visit https://fly.io
2. Install CLI: `brew install flyctl`
3. Run: `flyctl launch`
4. Add same environment variables
5. API URL: `https://your-app.fly.dev`

---

## 🌐 Step 3: Deploy Frontend to Netlify

### 3.1 Prepare Repository

1. Create `.gitignore` (if not exists):
```
node_modules/
.env
server.js
install.js
welcome.js
database-scripts/
*-capella.js
*.sql
.buildinfo.json
```

2. Push to GitHub:
```bash
git add .
git commit -m "Ready for Netlify deployment"
git push origin main
```

### 3.2 Connect to Netlify

1. **Visit https://app.netlify.com**

2. **Click "Add new site" > "Import an existing project"**

3. **Select GitHub**
   - Select your repository
   - Production branch: `main`
   - Build command: `npm run build`
   - Publish directory: `.` (root)

4. **Deploy**
   - Netlify will run `npm run build`
   - Frontend uploaded automatically
   - Your site: `https://your-site.netlify.app`

### 3.3 Add Environment Variables

1. Go to **Site Settings** > **Environment variables**
2. Click **Add a variable**
3. Add:
   ```
   REACT_APP_API_URL=https://your-backend.onrender.com
   ```
   (Replace with your actual backend URL from Step 2)

4. **Redeploy:**
   - Go to **Deployments**
   - Click **Trigger deploy** > **Deploy site**

---

## ✅ Step 4: Verify Connection

### Test 1: Check Frontend Loads
```
https://your-site.netlify.app/
```
You should see login page

### Test 2: Check API Connection
Open browser console (F12) and verify:
```javascript
🔧 Environment: production
🌐 API URL: https://your-backend.onrender.com
💾 Using LocalStorage: false
```

### Test 3: Login Test
- Username: `admin`
- Password: `admin123`
- Click "Login"

### Test 4: Add Student
1. Go to "Kelola Siswa"
2. Click "Tambah Siswa"
3. Fill form and click "Tambah"
4. Check Couchbase console to verify data saved

### Test 5: Monitor Backend
On Render:
- Go to **Logs**
- Check for errors/messages
- Should see successful API calls

---

## 🔧 Environment Detection

The application automatically detects environment:

```javascript
// Local Development (localhost:3000)
🔧 Environment: development
🌐 API URL: http://localhost:3000
💾 Using LocalStorage: true

// Production (Netlify)
🔧 Environment: production
🌐 API URL: https://your-backend.onrender.com
💾 Using LocalStorage: false
```

---

## 🚨 Troubleshooting

### Frontend Shows Blank Page
```bash
# Check build output
npm run build

# Look for errors:
✅ index.html present
❌ pages/ directory missing
❌ css/style.css not found
```

### Login Button Doesn't Work
1. Check browser console (F12)
2. Look for CORS error
3. Verify `REACT_APP_API_URL` environment variable set
4. Check backend is running: `curl https://your-backend.onrender.com/`

### Backend Connection Timeout
- Render free tier sleeps after 15 min
- Click backend link once to wake it up
- Then try login again

### Data Not Saving
1. Check Couchbase credentials in backend
2. Verify Couchbase Capella is running
3. Check browser console for errors
4. Verify `COUCHBASE_*` environment variables on backend

### Environment Variable Not Working
1. Verify spelling: `REACT_APP_API_URL` (exact)
2. Redeploy after adding variable
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check Netlify deploy logs

---

## 📊 Architecture Summary

```
┌─────────────────────────────────────────────────┐
│          BROWSER (User's Computer)              │
│  ┌───────────────────────────────────────────┐  │
│  │  Frontend SPA (HTML/CSS/JS)               │  │
│  │  - index.html                             │  │
│  │  - pages/admin-dashboard.html             │  │
│  │  - js/config.js (auto-detects API URL)   │  │
│  │  - js/api-connector.js (calls backend)   │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
                       ↓ HTTP/HTTPS
        ┌──────────────────────────────┐
        │    NETLIFY CDN               │
        │ https://your-site.netlify.app│
        │                              │
        │ - Hosts static files         │
        │ - Auto HTTPS                 │
        │ - Auto redirects             │
        │ - Global CDN                 │
        └──────────────────────────────┘
                       ↓
         REACT_APP_API_URL environment var
                       ↓
        ┌──────────────────────────────┐
        │  BACKEND API SERVER          │
        │ https://your-api.onrender.com│
        │                              │
        │ - Node.js Express            │
        │ - REST endpoints             │
        │ - CORS headers               │
        │ - Database logic             │
        └──────────────────────────────┘
                       ↓ SDK
        ┌──────────────────────────────┐
        │ COUCHBASE CAPELLA CLOUD      │
        │ svc-dqis-node-001.couchbase  │
        │                              │
        │ - Student data               │
        │ - Teacher data               │
        │ - Classes & subjects         │
        │ - Grades & schedules         │
        └──────────────────────────────┘
```

---

## 📝 Environment Variables Reference

### Frontend (.env on Netlify Dashboard)
```
REACT_APP_API_URL=https://your-backend.onrender.com
```

### Backend (Environment on Render/Railway/Fly.io)
```
COUCHBASE_HOST=svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com
COUCHBASE_USERNAME=sd_mudel
COUCHBASE_PASSWORD=Dari29$$$
COUCHBASE_BUCKET=sd-mudel
PORT=3000
NODE_ENV=production
```

---

## 🎯 Next Steps

1. ✅ Test locally with `npm run build`
2. ✅ Deploy backend (choose Render/Railway/Fly.io)
3. ✅ Deploy frontend to Netlify
4. ✅ Set `REACT_APP_API_URL` environment variable
5. ✅ Test login and CRUD operations
6. ✅ Monitor backend logs for errors
7. ✅ Share frontend URL with users

---

## 🆘 Need Help?

Check the logs:

**Frontend (Netlify):**
- Go to https://app.netlify.com
- Click "Deployments" to see build logs
- Click "Functions" to see any errors

**Backend (Render):**
- Go to render.com dashboard
- Click your service
- Check "Logs" tab in real-time

**Local Development:**
```bash
# Check if backend is running
curl http://localhost:3000

# Check if frontend is serving
npm run build

# View build output
cat .buildinfo.json
```

