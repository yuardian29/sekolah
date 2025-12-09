# 🚀 DEPLOY DALAM 5 MENIT

## LANGKAH 1: Push ke GitHub (2 menit)

```bash
cd /Users/yuardian/Documents/coba\ AI\ VSC/school-management-system

git add .
git commit -m "Deploy ke Netlify"
git push origin main
```

Jika belum punya git:
```bash
git init
git add .
git commit -m "First commit"
git remote add origin https://github.com/YOUR-USERNAME/repo-name.git
git push -u origin main
```

## LANGKAH 2: Buka Netlify (2 menit)

1. Kunjungi: **https://app.netlify.com**
2. Klik **"Add new site"** → **"Import an existing project"**
3. Pilih **GitHub**
4. Pilih repository Anda
5. Klik **"Deploy site"**

## LANGKAH 3: Tunggu Deploy (1 menit)

Netlify akan:
- ✅ Pull dari GitHub
- ✅ Build
- ✅ Deploy

Ketika selesai, Anda dapat URL: **https://your-site.netlify.app**

## LANGKAH 4: Login & Test!

Buka URL dan login:
- Username: `admin`
- Password: `admin123`

**SELESAI! 🎉**

---

## Apa yang Sudah Setup?

✅ Frontend (HTML/CSS/JS)  
✅ Database (Couchbase Capella)  
✅ Authentication  
✅ Dashboards (Admin/Teacher/Student)  
✅ No backend server needed!  

---

## Jika Ada Masalah?

### Error saat deploy?
- Cek .gitignore ada `node_modules/` dan `server.js`
- Cek file tidak error
- Lihat Netlify logs

### Login tidak bisa?
- Buka Console (F12)
- Lihat error message
- Cek Couchbase credentials

### Blank page?
- Buka Console (F12)
- Lihat error
- Cek network tab

---

## Docs Lengkap?

Baca: **DEPLOY_SIMPLE.md**

---

**IT'S THAT SIMPLE! 🎊**
