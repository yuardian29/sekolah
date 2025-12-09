# 📊 CREATE TABLES UNTUK COUCHBASE

Panduan lengkap untuk membuat collections (tables) dan indexes di Couchbase Capella.

## 🎯 PILIHAN 1: Pakai Script Node.js (RECOMMENDED)

### Step 1: Persiapkan file

File sudah siap: `create-tables.js`

### Step 2: Install Couchbase SDK

```bash
npm install couchbase
```

### Step 3: Jalankan script

```bash
node create-tables.js
```

### Output yang diharapkan

```
🚀 Creating tables/collections...

🔌 Connecting to Couchbase Capella...
✅ Connected!

📋 Creating collections...
  ✅ Collection created: _default.students
  ✅ Collection created: _default.teachers
  ✅ Collection created: _default.classes
  ✅ Collection created: _default.subjects
  ✅ Collection created: _default.schedules
  ✅ Collection created: _default.grades
  ✅ Collection created: _default.attendance
  ✅ Collection created: _default.assignments
  ✅ Collection created: _default.announcements
  ✅ Collection created: _default.users

📊 Creating indexes...
  ✅ Index created: idx_students_type
  ✅ Index created: idx_students_nis
  ✅ Index created: idx_students_class
  ... (dan seterusnya)

🎉 All tables and indexes created successfully!
```

---

## 🎯 PILIHAN 2: Manual di Couchbase Console

### Step 1: Login ke Couchbase Capella

1. Buka: https://cloud.couchbase.com
2. Login dengan akun Anda
3. Pilih cluster: `sd_mudel`

### Step 2: Buka Query Editor

1. Klik menu **Query**
2. Pilih bucket: `sd-mudel`
3. Klik **Query Editor**

### Step 3: Copy-paste SQL

Copy isi dari `create-tables.sql` dan paste di Query Editor:

```sql
-- CREATE COLLECTIONS
CREATE COLLECTION IF NOT EXISTS `sd-mudel`.`_default`.`students`;
CREATE COLLECTION IF NOT EXISTS `sd-mudel`.`_default`.`teachers`;
CREATE COLLECTION IF NOT EXISTS `sd-mudel`.`_default`.`classes`;
-- ... (dan seterusnya)
```

### Step 4: Execute

Klik tombol **Execute** atau tekan **Ctrl+Enter**

### Step 5: Verify

Jalankan query untuk verify:

```sql
SELECT * FROM system:collections WHERE bucket_name = 'sd-mudel';
```

---

## 📋 COLLECTIONS YANG DIBUAT

| Collection | Fungsi | Contoh Data |
|---|---|---|
| `students` | Data siswa | NIS, nama, kelas |
| `teachers` | Data guru | NIP, nama, mata pelajaran |
| `classes` | Data kelas | Nama kelas, guru, ruangan |
| `subjects` | Mata pelajaran | Nama, kode, deskripsi |
| `schedules` | Jadwal pelajaran | Waktu, kelas, guru, ruangan |
| `grades` | Nilai siswa | NIS, mata pelajaran, skor |
| `attendance` | Kehadiran siswa | NIS, tanggal, status |
| `assignments` | Tugas/PR | Judul, deadline, kelas |
| `announcements` | Pengumuman | Konten, tanggal, penulis |
| `users` | Data pengguna | Username, password, role |

---

## 📊 INDEXES YANG DIBUAT

### Students Indexes
- `idx_students_type` - Query berdasarkan type
- `idx_students_nis` - Query berdasarkan NIS
- `idx_students_class` - Query berdasarkan kelas

### Teachers Indexes
- `idx_teachers_type` - Query berdasarkan type
- `idx_teachers_nip` - Query berdasarkan NIP
- `idx_teachers_subject` - Query berdasarkan mata pelajaran

### Grades Indexes
- `idx_grades_nis` - Query nilai berdasarkan NIS
- `idx_grades_subject` - Query nilai berdasarkan mata pelajaran

### Attendance Indexes
- `idx_attendance_nis` - Query kehadiran berdasarkan NIS
- `idx_attendance_date` - Query kehadiran berdasarkan tanggal

### Users Indexes
- `idx_users_role` - Query pengguna berdasarkan role
- `idx_users_username` - Query pengguna berdasarkan username

---

## 🔍 VERIFY COLLECTIONS DIBUAT

Jalankan query di Couchbase Console:

```sql
SELECT * FROM system:collections WHERE bucket_name = 'sd-mudel';
```

Output:
```
[
  {
    "name": "students",
    "scope": "_default"
  },
  {
    "name": "teachers",
    "scope": "_default"
  },
  ... (dan seterusnya)
]
```

---

## 🔍 VERIFY INDEXES DIBUAT

```sql
SELECT * FROM system:indexes WHERE bucket_name = 'sd-mudel';
```

---

## 🗑️ DROP COLLECTIONS (Jika diperlukan)

Jika ingin menghapus semua collections:

```sql
DROP COLLECTION IF EXISTS `sd-mudel`.`_default`.`students`;
DROP COLLECTION IF EXISTS `sd-mudel`.`_default`.`teachers`;
DROP COLLECTION IF EXISTS `sd-mudel`.`_default`.`classes`;
-- ... (dan seterusnya)
```

---

## 📝 DATA SCHEMA EXAMPLES

### Student Document
```json
{
  "type": "student",
  "nis": "0001",
  "name": "Budi Santoso",
  "class": "X IPA 1",
  "email": "budi@school.com",
  "phone": "08123456789",
  "address": "Jl. Merdeka 123",
  "parentName": "Heru Santoso",
  "parentPhone": "08987654321",
  "createdAt": "2024-01-01T10:00:00Z"
}
```

### Teacher Document
```json
{
  "type": "teacher",
  "nip": "123456789",
  "name": "Ibu Siti Nurhaliza",
  "subject": "Mathematics",
  "email": "siti@school.com",
  "phone": "08111111111",
  "experience": 8,
  "createdAt": "2024-01-01T10:00:00Z"
}
```

### Grade Document
```json
{
  "type": "grade",
  "nis": "0001",
  "subject": "Mathematics",
  "semester": 1,
  "score": 85,
  "date": "2024-01-15T10:00:00Z"
}
```

---

## ⚡ QUICK COMMANDS

### Setup lengkap (recommended)
```bash
npm install couchbase
node create-tables.js
```

### Verify
```bash
# Buka Couchbase Console
# Query: SELECT * FROM system:collections WHERE bucket_name = 'sd-mudel';
```

### Insert sample data
```bash
npm run import-data
```

---

## 🆘 TROUBLESHOOTING

### Error: "Connection failed"
- Check internet connection
- Verify Couchbase cluster running
- Check credentials (sd_mudel / Dari29$$$)

### Error: "Collection already exists"
- Sudah buat sebelumnya, tidak perlu buat lagi
- Atau drop dulu lalu buat ulang

### Error: "Bucket not found"
- Verify bucket `sd-mudel` ada di Couchbase
- Jika belum ada, create bucket dulu

---

## ✅ CHECKLIST

- ☑️ Couchbase Capella account active
- ☑️ Bucket `sd-mudel` sudah ada
- ☑️ Collections dibuat
- ☑️ Indexes dibuat
- ☑️ Verify di Couchbase Console
- ☑️ Siap untuk import data

---

**Status: READY FOR USE** ✨

Collections dan indexes sudah dibuat dan siap menerima data!
