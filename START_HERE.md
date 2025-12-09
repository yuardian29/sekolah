# 🎯 MULAI DI SINI - FIRST TIME SETUP

Panduan untuk pertama kali menjalankan School Management System.

---

## ⚡ 3 LANGKAH SETUP

### Langkah 1: Jalankan Installer

```bash
npm run install-app
```

**Installer akan melakukan:**
1. ✅ Membuat file `.env` dengan Couchbase credentials
2. ✅ Test koneksi ke database
3. ✅ Create collections (optional)
4. ✅ Create indexes (optional)
5. ✅ Import sample data (optional)
6. ✅ Install npm dependencies

**Estimated time:** 5-10 minutes

---

### Langkah 2: Jalankan Server

```bash
npm start
```

**Output yang akan Anda lihat:**
```
✅ Connected to Couchbase Capella!
🚀 Server running on http://localhost:3000
```

---

### Langkah 3: Buka di Browser

Buka: **http://localhost:3000**

Login dengan credentials:
```
Username: admin
Password: admin123
```

---

## 🔐 LOGIN CREDENTIALS

Setelah installer selesai, gunakan credentials ini:

| Role | Username | Password |
|------|----------|----------|
| 👤 **Admin** | admin | admin123 |
| 👨‍🏫 **Teacher** | 123456789 | guru123 |
| 👨‍🎓 **Student** | 0001 | password123 |

---

## 📋 APA YANG DILAKUKAN INSTALLER?

### STEP 1: Setup .env File
```
Create/update file dengan:
- COUCHBASE_HOST
- COUCHBASE_USERNAME  
- COUCHBASE_PASSWORD
- COUCHBASE_BUCKET
- PORT
```

Pre-filled credentials:
```
Host:     svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com
Username: sd_mudel
Password: Dari29$$$
```

Anda bisa:
- ✅ Accept defaults (tekan Enter)
- ✅ Override dengan values lain
- ✅ Update kapan saja

### STEP 2: Test Connection
Installer akan test koneksi ke Couchbase untuk memastikan credentials benar.

### STEP 3: Create Collections (Optional)
Buat 10 collections untuk organize data:
```
school/
  ├── students, teachers, classes, subjects
academic/
  ├── grades, attendance, assignments
communication/
  ├── announcements, messages
system/
  └── logs
```

### STEP 4: Create Indexes (Optional)
Buat 14 database indexes untuk performa query yang lebih cepat (~10x).

### STEP 5: Import Data (Optional)
Import 11 sample documents:
- 3 students
- 2 teachers
- 1 admin
- 2 classes
- 3 subjects

### STEP 6: Install Dependencies (Optional)
Jalankan `npm install` untuk dependencies yang missing.

---

## ✅ VERIFIKASI SETUP

Setelah installer selesai, verify:

### Check 1: .env file
```bash
cat .env
```
Harus ada:
```
COUCHBASE_HOST=...
COUCHBASE_USERNAME=...
COUCHBASE_PASSWORD=...
COUCHBASE_BUCKET=sd-mudel
PORT=3000
```

### Check 2: Test Connection
```bash
npm run test-connection
```
Output:
```
✅ Connected to Couchbase Capella!
✅ Data loaded successfully
✅ ALL TESTS PASSED!
```

### Check 3: Server Running
```bash
npm start
```
Output:
```
✅ Connected to Couchbase Capella!
🚀 Server running on http://localhost:3000
```

### Check 4: Login Test
```
Open: http://localhost:3000
Login: admin / admin123
Check: Dashboard accessible
```

---

## 🆘 TROUBLESHOOTING

### Problem 1: "Connection Failed"

**Error message:**
```
❌ Connection failed: getaddrinfo ENOTFOUND svc-dqis-node-001...
```

**Solutions:**
1. Check internet connection
2. Verify Couchbase cluster is running
3. Check credentials (host, username, password)
4. Re-run installer: `npm run install-app`

### Problem 2: "Authentication Failed"

**Error message:**
```
❌ Connection failed: Invalid credentials
```

**Solutions:**
1. Check username (should be `sd_mudel`)
2. Check password (should be `Dari29$$$`)
3. Go to Couchbase console and verify user exists
4. Re-run installer and update credentials

### Problem 3: "Bucket Not Found"

**Error message:**
```
❌ Bucket "sd-mudel" not found
```

**Solutions:**
1. Go to Couchbase console: https://cloud.couchbase.com
2. Check if bucket exists in Buckets tab
3. If missing, create bucket named `sd-mudel`
4. Re-run: `npm run test-connection`

### Problem 4: "Port 3000 Already in Use"

**Error message:**
```
Error: listen EADDRINUSE :::3000
```

**Solutions:**
```bash
# Option 1: Kill process on port 3000
kill -9 $(lsof -t -i:3000)

# Option 2: Change port in .env
# Edit .env and change PORT=3001
nano .env
npm start
```

### Problem 5: "npm install Failed"

**Solutions:**
```bash
# Clear cache
rm -rf node_modules package-lock.json

# Retry install
npm install

# Or re-run installer
npm run install-app
```

---

## 📚 NEXT READINGS

Setelah setup berhasil:

| File | Content | When |
|------|---------|------|
| QUICKSTART.md | Quick reference | Want quick tips |
| DATABASE_SETUP_MENU.md | All tools overview | Want full details |
| SETUP_DATABASE_COMPLETE.md | Step-by-step guide | Need comprehensive guide |
| DATA_MANAGEMENT.md | Tools reference | Need to manage data |

---

## 🎯 WHAT TO DO NEXT

### 1. Test Login
```
URL: http://localhost:3000
Username: admin
Password: admin123
```

### 2. Explore Admin Dashboard
- Add new student
- Add new teacher
- View statistics
- Check data

### 3. Test Logout & Login with Other Roles
```
Teacher: 123456789 / guru123
Student: 0001 / password123
```

### 4. Verify Data
```
Go to: https://cloud.couchbase.com
Check: Collections → _default
See: All documents there
```

### 5. Explore Features
- CRUD operations
- Data export
- Search/filter
- Dashboard views

---

## 🔧 COMMON COMMANDS

```bash
# Setup
npm run install-app        # Run installer

# Run
npm start                  # Start server

# Data
npm run import-data        # Import sample data
npm run delete-data        # Reset all data
npm run test-connection    # Test database

# Database
npm run create-collections # Create collections
npm run create-indexes     # Create indexes
```

---

## 💡 PRO TIPS

1. **Keep .env file safe**
   - Never share credentials
   - Never commit to GitHub
   - It's in .gitignore by default

2. **Re-run installer anytime**
   - Change credentials: `npm run install-app`
   - Update configuration: `npm run install-app`
   - Reset data: `npm run delete-data` then `npm run import-data`

3. **Monitor Couchbase**
   - Open dashboard: https://cloud.couchbase.com
   - Check bucket status
   - Monitor data
   - Review backups

4. **Use demo data**
   - Pre-filled credentials ready to test
   - 11 sample documents for testing
   - Can add/edit/delete anytime

---

## 🚀 READY?

Run this now:

```bash
npm run install-app
```

Then:

```bash
npm start
```

Open: **http://localhost:3000**

**Happy learning! 🎉**

---

## 📞 NEED MORE HELP?

Check these files:
- `QUICKSTART.md` - Quick reference
- `SETUP_DATABASE_COMPLETE.md` - Complete guide
- `DATABASE_SETUP_MENU.md` - All tools
- `DATA_MANAGEMENT.md` - Data tools

Or troubleshoot:
- Test connection: `npm run test-connection`
- Check logs: Look at terminal output
- Review .env: `cat .env`
- Verify database: https://cloud.couchbase.com

---

**Start with: `npm run install-app` 👈**
