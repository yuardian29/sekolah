// server-neon.js
// Backend Server untuk Neon PostgreSQL
// Express.js API Server

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ========================
// MIDDLEWARE
// ========================

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ========================
// DATABASE CONNECTION
// ========================

const connectionString = 'postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

const pool = new Pool({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

console.log('✅ Neon PostgreSQL Pool initialized');

// ========================
// HEALTH CHECK
// ========================

app.get('/api/health', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    res.json({
      status: 'ok',
      database: 'connected',
      timestamp: result.rows[0].now
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      database: 'disconnected',
      error: error.message
    });
  }
});

// ========================
// DATABASE QUERY ENDPOINT
// ========================

app.post('/api/db', async (req, res) => {
  const { query, params = [] } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query(query, params);
    client.release();

    res.json({
      success: true,
      rows: result.rows,
      rowCount: result.rowCount,
      command: result.command
    });
  } catch (error) {
    console.error('Database query error:', error);
    res.status(500).json({
      error: error.message,
      query: query
    });
  }
});

// ========================
// STUDENTS ROUTES
// ========================

app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY nis');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/students/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students WHERE id = $1', [req.params.id]);
    res.json(result.rows[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/students', async (req, res) => {
  const { nis, name, class: className, email, phone, address, parentName, parentPhone } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO students (nis, name, class, email, phone, address, parent_name, parent_phone) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [nis, name, className, email, phone, address, parentName, parentPhone]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  const fields = [];
  const values = [];
  let paramCount = 1;

  for (const [key, value] of Object.entries(req.body)) {
    fields.push(`${key} = $${paramCount}`);
    values.push(value);
    paramCount++;
  }

  values.push(req.params.id);
  
  try {
    const query = `UPDATE students SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM students WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// TEACHERS ROUTES
// ========================

app.get('/api/teachers', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM teachers ORDER BY nip');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/teachers/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM teachers WHERE id = $1', [req.params.id]);
    res.json(result.rows[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/teachers', async (req, res) => {
  const { nip, name, subject, email, phone, experience, qualification } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO teachers (nip, name, subject, email, phone, experience, qualification) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [nip, name, subject, email, phone, experience || 0, qualification || '']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/teachers/:id', async (req, res) => {
  const fields = [];
  const values = [];
  let paramCount = 1;

  for (const [key, value] of Object.entries(req.body)) {
    fields.push(`${key} = $${paramCount}`);
    values.push(value);
    paramCount++;
  }

  values.push(req.params.id);
  
  try {
    const query = `UPDATE teachers SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/teachers/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM teachers WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// CLASSES ROUTES
// ========================

app.get('/api/classes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM classes ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/classes/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM classes WHERE id = $1', [req.params.id]);
    res.json(result.rows[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/classes', async (req, res) => {
  const { name, level, teacherId, room, capacity, academicYear } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO classes (name, level, teacher_id, room, capacity, academic_year) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [name, level, teacherId, room, capacity, academicYear]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// GRADES ROUTES
// ========================

app.get('/api/grades/student/:studentId', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT g.*, s.name as subject_name, t.name as teacher_name
       FROM grades g
       JOIN subjects s ON g.subject_id = s.id
       JOIN teachers t ON g.teacher_id = t.id
       WHERE g.student_id = $1
       ORDER BY g.semester DESC, s.name`,
      [req.params.studentId]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/grades', async (req, res) => {
  const { studentId, classId, subjectId, teacherId, score, semester, assessmentDate, notes } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO grades (student_id, class_id, subject_id, teacher_id, score, semester, assessment_date, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [studentId, classId, subjectId, teacherId, score, semester, assessmentDate || new Date(), notes || '']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// ATTENDANCE ROUTES
// ========================

app.get('/api/attendance/student/:studentId', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM attendance WHERE student_id = $1 ORDER BY attendance_date DESC',
      [req.params.studentId]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/attendance/class/:classId/:date', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.*, s.name as student_name, s.nis
       FROM attendance a
       JOIN students s ON a.student_id = s.id
       WHERE a.class_id = $1 AND a.attendance_date = $2
       ORDER BY s.nis`,
      [req.params.classId, req.params.date]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/attendance', async (req, res) => {
  const { studentId, classId, attendanceDate, status, timeIn, notes } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO attendance (student_id, class_id, attendance_date, status, time_in, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [studentId, classId, attendanceDate, status, timeIn || null, notes || '']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// ANNOUNCEMENTS ROUTES
// ========================

app.get('/api/announcements', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM announcements ORDER BY published_date DESC LIMIT 50'
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/announcements', async (req, res) => {
  const { title, content, author, priority, visibleTo } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO announcements (title, content, author, priority, visible_to)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [title, content, author, priority || 'normal', visibleTo || 'all']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// ERROR HANDLER
// ========================

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// ========================
// START SERVER
// ========================

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: Neon PostgreSQL`);
  console.log(`🔗 Connection: postgresql://...@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb`);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received: closing HTTP server');
  await pool.end();
  process.exit(0);
});
