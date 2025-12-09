# 🚀 SCHOOL MANAGEMENT SYSTEM - GETTING STARTED

Panduan cepat untuk memulai aplikasi pertama kali.

---

## ⚡ QUICKSTART (3 LANGKAH)

### 1. Jalankan Installer

```bash
node install.js
```

Installer akan:
- ✅ Membuat file `.env` dengan credentials Couchbase
- ✅ Test koneksi ke database
- ✅ Create collections & scopes (optional)
- ✅ Create database indexes (optional)
- ✅ Import sample data (optional)
- ✅ Install npm dependencies

### 2. Jalankan Server

```bash
npm start
```

Expected output:
```
✅ Connected to Couchbase Capella!
🚀 Server running on http://localhost:3000
```

### 3. Buka di Browser

```
http://localhost:3000
```

Login dengan credentials:
```
ADMIN:    admin / admin123
TEACHER:  123456789 / guru123
STUDENT:  0001 / password123
```

---

## 📋 INSTALLER FLOW

Installer akan menanyakan Anda beberapa pertanyaan:

```
STEP 1: Check .env file
  → Buat atau update credentials Couchbase

STEP 2: Test Couchbase Connection
  → Verify koneksi ke database

STEP 3: Create Collections & Scopes (Optional)
  → Organize data dengan collections

STEP 4: Create Database Indexes (Optional)
  → Optimize query performance ~10x lebih cepat

STEP 5: Import Sample Data (Optional)
  → Load 11 sample documents untuk testing

STEP 6: Install Dependencies (Optional)
  → npm install untuk packages yang missing
```

---

## 🔧 CREDENTIALS COUCHBASE

Data credentials sudah pre-fill:

```
Host:     svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com
Username: sd_mudel
Password: Dari29$$$
Bucket:   sd-mudel
```

Jika berbeda, Anda bisa override saat installer berjalan.

---

## ❌ JIKA INSTALLER GAGAL

### Problem 1: Connection Failed

```bash
# Check credentials
echo $COUCHBASE_HOST
echo $COUCHBASE_USERNAME

# Test manual
node test-capella-connection.js
```

**Solutions:**
- Verify host/username/password benar
- Check internet connection
- Ensure Couchbase cluster "Healthy"

### Problem 2: npm install Failed

```bash
# Clear cache dan retry
rm -rf node_modules package-lock.json
npm install
```

### Problem 3: Collections/Indexes Failed

**Normal!** Jika sudah exist, script akan skip.

```bash
# Run manual setup
node create-collections.js
node create-indexes.js
node import-data-capella.js
```

---

## 🎯 WHAT GETS CREATED

### File `.env`
Configuration untuk Couchbase connection:
```
COUCHBASE_HOST=...
COUCHBASE_USERNAME=...
COUCHBASE_PASSWORD=...
COUCHBASE_BUCKET=school_management
PORT=3000
```

### Collections & Scopes (10 collections)
```
school/
  ├── students
  ├── teachers
  ├── classes
  └── subjects

academic/
  ├── grades
  ├── attendance
  └── assignments

communication/
  ├── announcements
  └── messages

system/
  └── logs
```

### Database Indexes (14 total)
Strategic indexes untuk:
- Type-based queries
- Student/Teacher lookups
- Date range queries
- Composite filters

### Sample Data (11 documents)
```
Students (3):   student_0001, student_0002, student_0003
Teachers (2):   teacher_001, teacher_002
Admin (1):      admin_001
Classes (2):    class_X1, class_X2
Subjects (3):   subject_001, subject_002, subject_003
```

---

## 📚 AVAILABLE SCRIPTS

After installation, Anda bisa jalankan:

```bash
# Development
npm start                  # Start server

# Data Management
node import-data-capella.js      # Import data
node delete-data-capella.js      # Reset data
node test-capella-connection.js  # Test connection

# Database Setup (jika ada update)
node create-collections.js       # Create collections
node create-indexes.js           # Create indexes

# Re-run installer
node install.js                  # Run setup again
```

---

## 🔐 SECURITY TIPS

1. **Never commit .env to Git**
   - .env is in .gitignore by default
   - Keep credentials private!

2. **Use strong passwords**
   - Credentials di .env adalah production password
   - Change if exposed

3. **Enable backups**
   - Couchbase Capella backup automatic
   - Default: daily, 7-day retention

---

## 🚀 NEXT STEPS

### 1. Local Testing
```bash
npm start
http://localhost:3000
Login & test CRUD
```

### 2. Verify Data
```bash
# Check data in Couchbase console
https://cloud.couchbase.com
Bucket → Collections → _default
```

### 3. Deploy (Future)
```bash
# Backend deployment
# Frontend deployment to Netlify
# See: DEPLOYMENT_GUIDE.md
```

---

## 📞 TROUBLESHOOTING

| Issue | Solution |
|-------|----------|
| Connection failed | Check .env credentials, test-capella-connection.js |
| npm install failed | rm -rf node_modules && npm install |
| Collections error | Collections optional, continue anyway |
| Data import error | Check Couchbase console, try again later |
| Port 3000 in use | Change PORT in .env |

---

## 📖 DOCUMENTATION

- `DATABASE_SETUP_MENU.md` - Overview all tools
- `IMPORT_DATA_QUICK_START.md` - Quick reference
- `SETUP_DATABASE_COMPLETE.md` - Complete setup guide
- `DATA_MANAGEMENT.md` - All tools reference
- `.env` - Configuration file

---

## 🎉 YOU'RE READY!

```bash
node install.js    # Run this first!
npm start          # Then this!
```

**Happy coding! 🚀**
