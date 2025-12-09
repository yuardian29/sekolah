# ⚡ Quick Reference Card

## 🎯 3-Step Deployment

### Step 1: Test Locally (5 min)
```bash
# Terminal 1: Run build check
npm run build

# Terminal 2: Start backend
npm start

# Terminal 3: Open frontend
python3 -m http.server 8000
# Visit: http://localhost:8000
```

### Step 2: Deploy Backend (10 min)
```
Go to: https://render.com
1. New Web Service
2. Connect GitHub repo
3. Add environment variables
4. Deploy
Copy your backend URL: https://your-api.onrender.com
```

### Step 3: Deploy Frontend (5 min)
```
Go to: https://app.netlify.com
1. Import existing project
2. Select GitHub repo
3. Build: npm run build
4. Publish: .
5. Add env var: REACT_APP_API_URL=https://your-api.onrender.com
6. Deploy
```

---

## 🔑 Key Files

| File | Purpose | Location |
|------|---------|----------|
| `js/config.js` | Auto-detect environment | NEW ✨ |
| `.env.example` | Environment variables template | NEW ✨ |
| `netlify.toml` | Netlify configuration | ✅ Exists |
| `build.js` | Build verification | ✅ Exists |
| `server.js` | Backend API | ✅ Exists |
| `.gitignore` | Git exclude rules | Create before push |

---

## 🌍 URLs After Deployment

| Service | URL | Environment |
|---------|-----|-------------|
| **Frontend** | https://your-site.netlify.app | Production |
| **Backend** | https://your-api.onrender.com | Production |
| **Couchbase** | svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com | Capella Cloud |

---

## 🧪 Test Commands

```bash
# Local development
npm run build        # Verify files
npm start           # Start backend

# Check backend is running
curl http://localhost:3000

# Check Netlify build
cat .buildinfo.json

# View build info
npm run build && cat .buildinfo.json
```

---

## 📦 Environment Variables

### On Netlify Dashboard
```
REACT_APP_API_URL=https://your-api.onrender.com
```

### On Backend (Render/Railway/Fly.io)
```
COUCHBASE_HOST=svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com
COUCHBASE_USERNAME=sd_mudel
COUCHBASE_PASSWORD=Dari29$$$
COUCHBASE_BUCKET=sd-mudel
PORT=3000
NODE_ENV=production
```

---

## 🎓 Demo Credentials

| Role | Username/NIP | Password |
|------|-------------|----------|
| Admin | `admin` | `admin123` |
| Teacher | `123456789` | `guru123` |
| Student | `0001` | `password123` |

---

## ❌ Common Issues

| Issue | Solution |
|-------|----------|
| Login fails | Check `REACT_APP_API_URL` set correctly |
| Blank page | Check browser console for errors |
| Timeout | Render free tier sleeps - wake it up |
| No data saving | Check Couchbase credentials on backend |
| 404 routes | netlify.toml should handle redirects ✅ |

---

## 📞 Support

1. **Check Logs:**
   - Netlify: Deployments → Build logs
   - Render: Logs tab
   - Browser: F12 → Console

2. **Common Fixes:**
   - Clear cache: Ctrl+Shift+Delete
   - Redeploy: Netlify → Trigger deploy
   - Restart: Render service restart button
   - Check vars: Site Settings → Environment

3. **Verify Connection:**
   ```bash
   # Backend running?
   curl https://your-api.onrender.com

   # Frontend API URL correct?
   # Check browser console for env vars
   ```

---

## ✨ What's New in This Update

✅ Created `js/config.js` - Auto-detects local vs production
✅ Created `.env.example` - Template for environment variables
✅ Updated all HTML files - Added config.js & api-connector.js
✅ Created comprehensive setup guide - NETLIFY_COMPLETE_SETUP.md
✅ Architecture is now cloud-ready!

---

## 🚀 Ready to Deploy?

1. Follow **NETLIFY_COMPLETE_SETUP.md** step-by-step
2. Test each step before moving to next
3. Keep your backend URL handy
4. Set environment variables carefully
5. Test login after each deployment

**You got this! 🎉**

