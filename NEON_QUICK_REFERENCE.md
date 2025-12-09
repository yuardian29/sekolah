// NEON_QUICK_REFERENCE.md

# ⚡ Neon PostgreSQL - Quick Reference

## 🔗 Connection Details

**Connection String:**
```
postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

**Credentials:**
- Username: `neondb_owner`
- Password: `npg_5sNpLWPb2oCv`
- Host: `ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech`
- Database: `neondb`
- Port: `5432`

## 🚀 Quick Start (5 Minutes)

```bash
# 1. Install
npm install

# 2. Create .env
cp .env.example .env

# 3. Create schema
npm run setup-neon

# 4. Test
npm run test-neon

# 5. Run
npm run start-neon

# 6. Open
# http://localhost:3000
```

## 🔑 Default Logins

| Role    | User     | Pass      |
|---------|----------|-----------|
| Admin   | admin    | admin123  |
| Teacher | guru123  | guru123   |
| Student | siswa001 | siswa001  |

## 📚 File Guide

| File | Purpose |
|------|---------|
| `neon-schema.sql` | Database schema |
| `server-neon.js` | Backend API |
| `js/database-neon.js` | Database class |
| `test-neon-connection.js` | Connection test |
| `.env.example` | Config template |
| `NEON_SETUP_GUIDE.md` | Full guide |

## 📋 npm Scripts

```bash
npm run start-neon          # Start backend
npm run test-neon           # Test connection
npm run setup-neon          # Create schema
npm run build               # Build frontend
npm install                 # Install deps
```

## 🧪 Testing

### Check Connection
```bash
npm run test-neon
```

### Test with curl
```bash
# Health check
curl http://localhost:3000/api/health

# Get students
curl http://localhost:3000/api/students

# Get teachers
curl http://localhost:3000/api/teachers
```

### Test with psql
```bash
# Direct database query
psql 'postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'

# List tables
\dt

# Show students
SELECT * FROM students;

# Count records
SELECT COUNT(*) FROM students;
```

## 📊 11 Tables

```
users → login credentials
students → student data
teachers → teacher data
classes → class info
subjects → subjects
grades → student grades
attendance → attendance tracking
assignments → assignments
schedules → class schedules
enrollments → student-class enrollment
announcements → announcements
```

## 🔌 API Endpoints (30+)

### Students
- `GET /api/students` - All students
- `GET /api/students/:id` - One student
- `POST /api/students` - Add student
- `PUT /api/students/:id` - Update
- `DELETE /api/students/:id` - Delete

### Teachers
- `GET /api/teachers` - All teachers
- `GET /api/teachers/:id` - One teacher
- `POST /api/teachers` - Add teacher
- `PUT /api/teachers/:id` - Update
- `DELETE /api/teachers/:id` - Delete

### Grades
- `GET /api/grades/student/:id` - Student grades
- `POST /api/grades` - Add grade

### Attendance
- `GET /api/attendance/student/:id` - Student attendance
- `GET /api/attendance/class/:id/:date` - Class attendance
- `POST /api/attendance` - Mark attendance

### Announcements
- `GET /api/announcements` - All announcements
- `POST /api/announcements` - Create

### Health
- `GET /api/health` - Server status
- `POST /api/db` - Direct query

## ⚙️ Configuration

### .env File
```env
DATABASE_URL=postgresql://...
PORT=3000
NODE_ENV=development
```

### server-neon.js
- Express server on port 3000
- CORS enabled
- SSL connection pooling
- Error handling

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Connection failed | Check DATABASE_URL in .env |
| Port 3000 in use | Change PORT in .env |
| Tables not found | Run `npm run setup-neon` |
| psql not found | Use Neon Console instead |
| SSL error | Update pg module: `npm install pg@latest` |

## 📊 Sample Data

**Students:**
- NIS 0001: Budi Santoso (X IPA 1)
- NIS 0002: Siti Nurhaliza (X IPA 1)
- NIS 0003: Rudi Hermawan (X IPS 1)

**Teachers:**
- NIP 123456789: Ibu Siti (Mathematics)
- NIP 987654321: Pak Ahmad (Physics)
- NIP 555555555: Ibu Eka (English)

**Classes:**
- X IPA 1 (40 capacity, 35 students)
- X IPS 1 (40 capacity, 32 students)
- XI IPA 1 (40 capacity, 36 students)

## 🔒 Security

- ✅ SSL/TLS encryption
- ✅ Parameterized queries
- ✅ Password hashing ready
- ✅ CORS configured
- ✅ .env for secrets

## 📈 Performance

- 30+ indexes optimized
- Connection pooling enabled
- Prepared statements support
- Query caching ready

## 🎯 Deployment Ready

### Deploy to Railway.app
1. Push to GitHub
2. Create Railway project
3. Connect GitHub repo
4. Set DATABASE_URL env var
5. Deploy!

### Deploy to Render.com
1. Push to GitHub
2. Create Render service
3. Connect GitHub
4. Set environment variables
5. Deploy!

## 📞 Quick Fixes

### Reset Database
```bash
# Re-run schema
npm run setup-neon
```

### Clear Cache
```bash
# Remove node_modules
rm -rf node_modules
npm install
```

### Update pg Driver
```bash
npm install pg@latest
```

## 📚 Resources

- Docs: https://neon.tech/docs
- PostgreSQL: https://postgresql.org
- Express: https://expressjs.com
- Node pg: https://node-postgres.com

## ✅ Checklist

- [ ] Node.js installed
- [ ] npm install done
- [ ] .env file created
- [ ] Schema created
- [ ] Test passed
- [ ] Server running
- [ ] Frontend accessible
- [ ] Login works
- [ ] Data visible

---

**Status:** 🟢 READY
**Backend:** Express.js
**Database:** Neon PostgreSQL
**Updated:** December 2024
