# 🚀 DEPLOY KE NETLIFY - PANDUAN LENGKAP

Panduan step-by-step untuk deploy School Management System ke Netlify.

---

## 📋 PENTING: Netlify Hanya untuk FRONTEND

Netlify **HANYA** bisa host frontend (HTML, CSS, JS). 

**Backend server (Node.js) harus di-host terpisah di:**
- Render.com
- Railway.app
- Fly.io
- Heroku

---

## ⚙️ SETUP LOKAL DULU

Sebelum deploy ke Netlify, pastikan sudah setup lokal:

```bash
# 1. Install & setup database
npm run install-app

# 2. Test server locally
npm start

# 3. Test aplikasi di browser
http://localhost:3000

# 4. Jika semua work, lanjut ke deploy
```

---

## 🔧 STRUKTUR YANG AKAN DI-DEPLOY

Hanya file-file ini yang perlu untuk Netlify:

```
/
├── index.html                ✅ Login page
├── netlify.toml             ✅ Netlify config
├── .gitignore              ✅ Git config
├── package.json            ✅ (untuk build process)
├── build.js                ✅ Build script
│
├── pages/                  ✅ Dashboards
│   ├── admin-dashboard.html
│   ├── student-dashboard.html
│   └── teacher-dashboard.html
│
├── css/                    ✅ Styling
│   └── style.css
│
└── js/                     ✅ Frontend JS
    ├── auth.js
    ├── admin-dashboard.js
    ├── student-dashboard.js
    ├── teacher-dashboard.js
    ├── database.js (LocalStorage fallback)
    └── database-helpers.js

TIDAK PERLU DI-DEPLOY:
❌ server.js                 (Backend - host terpisah)
❌ install.js               (Setup lokal saja)
❌ import-data-capella.js   (Backend)
❌ create-collections.js    (Backend)
❌ .env                     (Sensitive - jangan commit)
❌ node_modules/            (Auto-generated)
```

---

## 📝 STEP 1: SETUP .gitignore

Pastikan `.gitignore` ada dengan content:

```
# Environment
.env
.env.local
.env.*.local

# Dependencies
node_modules/
package-lock.json

# IDE
.vscode/
.idea/

# Build
.buildinfo.json
dist/
build/

# Logs
logs/
*.log

# OS
.DS_Store
Thumbs.db
```

---

## 🔐 STEP 2: SETUP ENVIRONMENT VARIABLES DI NETLIFY

Jika frontend butuh connect ke backend API:

1. **Login ke Netlify:**
   ```
   https://app.netlify.com
   ```

2. **Select Site → Settings → Environment**

3. **Add Environment Variables:**
   ```
   REACT_APP_API_URL = https://your-backend.herokuapp.com
   VITE_API_URL = https://your-backend.herokuapp.com
   ```

**TAPI INGAT:** Credentials sensitive (username/password) JANGAN di-Netlify!
Hanya API endpoint yang public.

---

## 📤 STEP 3: DEPLOY KE NETLIFY

### Option A: Via GitHub (RECOMMENDED)

1. **Push ke GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/school-management.git
   git push -u origin main
   ```

2. **Connect Netlify ke GitHub:**
   - Login: https://app.netlify.com
   - "New site from Git"
   - Select GitHub
   - Select repository
   - Configure:
     ```
     Build command: npm run build
     Publish directory: .
     ```
   - Click "Deploy"

### Option B: Via CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

### Option C: Via Drag & Drop

1. Go: https://app.netlify.com
2. Drag & drop folder
3. Done!

---

## ✅ AFTER DEPLOYMENT

### Check 1: Website Accessible

```
https://your-site.netlify.app
```

Should show login page.

### Check 2: API Connection

Jika butuh connect ke backend API, update di JS:

```javascript
// File: js/auth.js atau js/api-connector.js

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

// Or hardcode untuk production:
const API_URL = 'https://your-backend.herokuapp.com';
```

### Check 3: SPA Routing

Jika routing tidak work, check `netlify.toml`:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Ini sudah ada di file.

---

## 🔗 BACKEND DEPLOYMENT (TERPISAH)

Backend (Node.js) harus di-host terpisah:

### Option 1: Render.com (RECOMMENDED)

```bash
# 1. Create Render account
https://render.com

# 2. Create Web Service
- Connect GitHub repo
- Environment: Node
- Build: npm install
- Start: node server.js

# 3. Add Environment Variables:
COUCHBASE_HOST=...
COUCHBASE_USERNAME=...
COUCHBASE_PASSWORD=...
   COUCHBASE_BUCKET=sd-mudel
   PORT=3000# 4. Deploy!
```

### Option 2: Railway.app

```bash
# 1. Create Railway account
https://railway.app

# 2. Create New Project
- Deploy from GitHub
- Select repo
- Add env variables
- Deploy!
```

### Option 3: Fly.io

```bash
# 1. Install Fly CLI
curl -L https://fly.io/install.sh | sh

# 2. Login
fly auth login

# 3. Launch
fly launch

# 4. Deploy
fly deploy
```

---

## 🌐 CONNECT FRONTEND & BACKEND

Setelah kedua siap:

### Update Frontend

File: `js/api-connector.js` atau `js/auth.js`

```javascript
// BEFORE (localhost)
const API_URL = 'http://localhost:3000';

// AFTER (production)
const API_URL = 'https://your-backend-domain.com';
```

### Or Use Environment Variable

```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
```

Kemudian di Netlify Environment:
```
REACT_APP_API_URL = https://your-backend-domain.com
```

---

## 🔒 SECURITY CHECKLIST

- [ ] `.env` tidak di-commit ke git
- [ ] `.env` di `.gitignore`
- [ ] Sensitive data hanya di-backend
- [ ] API credentials di backend .env saja
- [ ] Frontend hanya butuh API endpoint (public)
- [ ] CORS di-configure di backend
- [ ] HTTPS enabled (Netlify default)
- [ ] Environment variables di-Netlify settings

---

## 📋 NETLIFY BUILD PROCESS

Saat Anda push ke GitHub:

1. Netlify detect changes
2. Run: `npm run build`
3. build.js akan:
   - Check required files
   - Verify structure
   - Create .buildinfo.json
4. Publish static files
5. Site live di: `https://site-name.netlify.app`

---

## 🆘 TROUBLESHOOTING

### Problem 1: Build Failed

Check build logs di Netlify dashboard:
```
Site → Deploys → Click latest → Check logs
```

Solutions:
- Check `npm run build` works locally
- Verify all required files exist
- Check package.json syntax

### Problem 2: Page Not Found (404)

Check `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This redirect all routes to index.html (SPA requirement).

### Problem 3: API Not Working

Check:
1. Backend is running (separate server)
2. CORS enabled di backend
3. API URL is correct
4. Network tab di browser DevTools

### Problem 4: Login Not Working

Check:
1. Is connecting to backend API?
2. Check backend credentials correct?
3. Check Couchbase connection working?
4. Check browser console for errors

---

## 📚 DEPLOYMENT SUMMARY

**Frontend (Netlify):**
- Static files only
- HTML, CSS, JS
- No server/backend
- Auto HTTPS
- Free tier: 100GB bandwidth

**Backend (Render/Railway/Fly.io):**
- Node.js server
- Database connection
- API endpoints
- Environment variables

**Database (Couchbase Capella):**
- Cloud hosted
- Auto backup
- Accessible from anywhere

---

## 🎉 AFTER EVERYTHING WORKS

1. **Frontend:** https://your-site.netlify.app
2. **Backend:** https://your-backend-domain.com
3. **Database:** https://cloud.couchbase.com (dashboard)

Everything connected and running! 🚀

---

## 📞 NEED HELP?

Netlify Issues:
- Check: https://docs.netlify.com
- Forum: https://community.netlify.com

Deployment Issues:
- Check logs in Netlify dashboard
- Test locally first: `npm start`
- Verify all files exist

Backend Issues:
- Separate deployment guide per provider
- Check backend server logs
- Verify Couchbase connection

---

**Ready to deploy? Push to GitHub! 🚀**
