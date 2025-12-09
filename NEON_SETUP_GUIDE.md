// NEON_SETUP_GUIDE.md

# 🚀 Setup Guide - Neon PostgreSQL

Panduan lengkap untuk menghubungkan School Management System dengan Neon PostgreSQL.

## 📋 Prerequisites

- Node.js v16+ terinstall
- npm atau yarn
- Akun Neon PostgreSQL (gratis: https://neon.tech)
- Terminal/Command Line

## 🔗 Koneksi String Neon

```
postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

**Breakdown:**
- **Username:** neondb_owner
- **Password:** npg_5sNpLWPb2oCv
- **Host:** ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech
- **Database:** neondb
- **Port:** 5432 (default)
- **SSL Mode:** require
- **Channel Binding:** require

## 📦 Installation Steps

### Step 1: Install Dependencies

```bash
cd school-management-system
npm install
```

Ini akan menginstall:
- express (web server)
- pg (PostgreSQL driver)
- cors (cross-origin support)
- dotenv (environment variables)

### Step 2: Setup Environment Variables

Buat file `.env` di root folder:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Database
DATABASE_URL=postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

# Server
PORT=3000
NODE_ENV=development
```

### Step 3: Create Database Schema

**Option A: Using npm script**

```bash
npm run setup-neon
```

**Option B: Using psql command**

```bash
psql 'postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require' -f neon-schema.sql
```

**Option C: Using Neon Console**

1. Buka https://console.neon.tech
2. Pilih project → SQL Editor
3. Copy-paste seluruh isi file `neon-schema.sql`
4. Klik "Execute"

### Step 4: Test Connection

```bash
npm run test-neon
```

Output yang diharapkan:

```
✅ Connection successful!
✅ Query successful!
✅ Tables found:
   - announcements
   - assignments
   - attendance
   - classes
   - enrollments
   - grades
   - schedules
   - students
   - subjects
   - teachers
   - users
✅ Record counts:
   announcements: 2 records
   assignments: 2 records
   attendance: 3 records
   classes: 3 records
   students: 3 records
   subjects: 3 records
   teachers: 3 records
   users: 3 records
```

### Step 5: Start Backend Server

```bash
npm run start-neon
```

Output:

```
🚀 Server running on http://localhost:3000
📊 Database: Neon PostgreSQL
🔗 Connection: postgresql://...@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb
```

### Step 6: Access Frontend

1. Buka browser: http://localhost:3000
2. Login dengan:
   - **Username:** admin
   - **Password:** admin123
3. Atau gunakan akun lain:
   - **Guru:** guru123 / guru123
   - **Siswa:** siswa001 / siswa001

## 📁 File Structure

```
school-management-system/
├── neon-schema.sql          # SQL schema untuk Neon
├── server-neon.js           # Backend server Express
├── test-neon-connection.js  # Connection testing
├── js/
│   ├── database-neon.js     # Database helper class
│   ├── config.js            # Configuration
│   └── ...
├── .env.example             # Environment template
├── package.json             # Updated dengan pg driver
└── ...
```

## 🔧 Configuration Files

### server-neon.js

Server Express yang menangani:
- `/api/health` - Health check
- `/api/db` - Generic database query
- `/api/students` - CRUD students
- `/api/teachers` - CRUD teachers
- `/api/classes` - CRUD classes
- `/api/grades` - Grades management
- `/api/attendance` - Attendance tracking
- `/api/announcements` - Announcements

### database-neon.js

JavaScript class untuk database operations:
```javascript
const db = new NeonDatabase();

// Students
await db.getStudents();
await db.addStudent({...});
await db.updateStudent(id, {...});

// Teachers
await db.getTeachers();
await db.addTeacher({...});

// And more...
```

## 🧪 API Testing

### Test dengan cURL

```bash
# Get all students
curl http://localhost:3000/api/students

# Get all teachers
curl http://localhost:3000/api/teachers

# Health check
curl http://localhost:3000/api/health
```

### Test dengan Postman

1. Buka Postman
2. Import koleksi atau buat requests:
   - GET http://localhost:3000/api/students
   - GET http://localhost:3000/api/teachers
   - POST http://localhost:3000/api/announcements

## 📊 Database Schema

### Tabel Utama

1. **users** - Untuk login (admin, teacher, student)
2. **students** - Data siswa
3. **teachers** - Data guru
4. **classes** - Data kelas
5. **subjects** - Data mata pelajaran
6. **grades** - Nilai siswa
7. **attendance** - Kehadiran
8. **assignments** - Tugas/PR
9. **schedules** - Jadwal pelajaran
10. **enrollments** - Enrollmen siswa ke kelas
11. **announcements** - Pengumuman

### Relationships

```
teachers ←─────→ classes
   ↓              ↓
schedules     students (via enrollments)
   ↑              ↑
subjects       grades
   ↑              ↑
assignments   attendance
```

## 🐛 Troubleshooting

### Error: "connect ECONNREFUSED"

- Periksa DATABASE_URL di .env
- Pastikan Neon database sudah active
- Test: `npm run test-neon`

### Error: "password authentication failed"

- Verifikasi username dan password di connection string
- Pastikan tidak ada typo
- Reset password di Neon console jika perlu

### Error: "sslmode=require failed"

- Pastikan firewall tidak memblokir SSL connection
- Update PostgreSQL client: `npm install pg@latest`
- Coba dengan `rejectUnauthorized: false` (sudah ada di kode)

### Schema tidak ter-create

```bash
# Option 1: Gunakan psql langsung
psql 'postgresql://...' -f neon-schema.sql

# Option 2: Jalankan di Neon Console
# https://console.neon.tech → SQL Editor

# Option 3: Debug dengan test
npm run test-neon
```

## 🚀 Deployment

### Deploy ke Render.com

1. Push ke GitHub
2. Buka https://render.com
3. Create New → Web Service
4. Connect GitHub repository
5. Environment variables:
   ```
   DATABASE_URL=postgresql://...
   PORT=3000
   NODE_ENV=production
   ```
6. Deploy!

### Deploy ke Railway.app

1. Push ke GitHub
2. Buka https://railway.app
3. Create New Project
4. Deploy from GitHub
5. Railway otomatis detect Neon jika env set
6. Done!

## 📚 SQL Schema Overview

### Users Table

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    password VARCHAR(255),
    email VARCHAR(100),
    role VARCHAR(20), -- admin|teacher|student
    active BOOLEAN,
    created_at TIMESTAMP
);
```

### Students Table

```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    nis VARCHAR(10) UNIQUE,
    name VARCHAR(100),
    class VARCHAR(20),
    email VARCHAR(100),
    phone VARCHAR(15),
    parent_name VARCHAR(100),
    enrollment_date DATE,
    status VARCHAR(20),
    created_at TIMESTAMP
);
```

### Teachers Table

```sql
CREATE TABLE teachers (
    id SERIAL PRIMARY KEY,
    nip VARCHAR(20) UNIQUE,
    name VARCHAR(100),
    subject VARCHAR(50),
    email VARCHAR(100),
    experience INTEGER,
    qualification VARCHAR(100),
    status VARCHAR(20),
    created_at TIMESTAMP
);
```

## ✅ Checklist

- [ ] Node.js terinstall
- [ ] Dependencies diinstall (`npm install`)
- [ ] .env file dibuat
- [ ] DATABASE_URL di-set dengan benar
- [ ] Schema ter-create (`npm run setup-neon`)
- [ ] Test passed (`npm run test-neon`)
- [ ] Server berjalan (`npm run start-neon`)
- [ ] Frontend accessible (http://localhost:3000)
- [ ] Login berhasil
- [ ] Dapat melihat data di dashboard

## 🎯 Quick Start

```bash
# 1. Install
npm install

# 2. Setup
cp .env.example .env
npm run setup-neon

# 3. Test
npm run test-neon

# 4. Run
npm run start-neon

# 5. Open browser
# http://localhost:3000
```

## 📞 Support

Jika ada error atau pertanyaan:

1. Baca error message dengan teliti
2. Jalankan `npm run test-neon`
3. Check `.env` configuration
4. Verify Neon dashboard: https://console.neon.tech
5. Check connection string format

## 🎓 Learning Resources

- PostgreSQL: https://www.postgresql.org/docs/
- Node.js pg module: https://node-postgres.com/
- Neon Documentation: https://neon.tech/docs
- Express.js: https://expressjs.com/

---

**Status:** ✅ Ready for Production
**Last Updated:** December 2024
**Database:** Neon PostgreSQL
**Backend:** Express.js
