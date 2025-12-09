// js/database-neon.js
// Connector ke Neon PostgreSQL
// Production-ready database connection

class NeonDatabase {
  constructor() {
    // Neon PostgreSQL Configuration
    this.connectionString = 'postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';
    
    // Parse connection string
    this.parseConnectionString();
    
    console.log('✅ Neon Database initialized');
    console.log(`📍 Host: ${this.host}`);
    console.log(`💾 Database: ${this.database}`);
  }

  parseConnectionString() {
    // postgresql://user:password@host:port/database?options
    const regex = /postgresql:\/\/([^:]+):([^@]+)@([^:]+):?(\d+)?\/([^?]+)/;
    const match = this.connectionString.match(regex);
    
    if (match) {
      this.username = match[1];
      this.password = match[2];
      this.host = match[3];
      this.port = match[4] || 5432;
      this.database = match[5];
    }
  }

  // ========================
  // API HELPER
  // ========================

  async executeQuery(query, params = []) {
    try {
      const response = await fetch('/api/db', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          params
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Database error');
      }

      const data = await response.json();
      return data.rows || [];
    } catch (error) {
      console.error('❌ Query error:', error);
      throw error;
    }
  }

  // ========================
  // STUDENTS OPERATIONS
  // ========================

  async getStudents() {
    return this.executeQuery('SELECT * FROM students ORDER BY nis');
  }

  async getStudentById(id) {
    const result = await this.executeQuery(
      'SELECT * FROM students WHERE id = $1',
      [id]
    );
    return result[0] || null;
  }

  async getStudentByNIS(nis) {
    const result = await this.executeQuery(
      'SELECT * FROM students WHERE nis = $1',
      [nis]
    );
    return result[0] || null;
  }

  async addStudent(student) {
    const result = await this.executeQuery(
      `INSERT INTO students (nis, name, class, email, phone, address, parent_name, parent_phone, enrollment_date, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING *`,
      [
        student.nis,
        student.name,
        student.class,
        student.email,
        student.phone,
        student.address,
        student.parentName,
        student.parentPhone,
        student.enrollmentDate || new Date().toISOString(),
        student.status || 'active'
      ]
    );
    return result[0];
  }

  async updateStudent(id, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(id);
    
    const query = `UPDATE students SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await this.executeQuery(query, values);
    return result[0];
  }

  async deleteStudent(id) {
    await this.executeQuery('DELETE FROM students WHERE id = $1', [id]);
    return true;
  }

  async getStudentsByClass(className) {
    return this.executeQuery(
      'SELECT * FROM students WHERE class = $1 ORDER BY nis',
      [className]
    );
  }

  // ========================
  // TEACHERS OPERATIONS
  // ========================

  async getTeachers() {
    return this.executeQuery('SELECT * FROM teachers ORDER BY nip');
  }

  async getTeacherById(id) {
    const result = await this.executeQuery(
      'SELECT * FROM teachers WHERE id = $1',
      [id]
    );
    return result[0] || null;
  }

  async getTeacherByNIP(nip) {
    const result = await this.executeQuery(
      'SELECT * FROM teachers WHERE nip = $1',
      [nip]
    );
    return result[0] || null;
  }

  async addTeacher(teacher) {
    const result = await this.executeQuery(
      `INSERT INTO teachers (nip, name, subject, email, phone, experience, qualification, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        teacher.nip,
        teacher.name,
        teacher.subject,
        teacher.email,
        teacher.phone,
        teacher.experience || 0,
        teacher.qualification || '',
        teacher.status || 'active'
      ]
    );
    return result[0];
  }

  async updateTeacher(id, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(id);
    
    const query = `UPDATE teachers SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await this.executeQuery(query, values);
    return result[0];
  }

  async deleteTeacher(id) {
    await this.executeQuery('DELETE FROM teachers WHERE id = $1', [id]);
    return true;
  }

  // ========================
  // CLASSES OPERATIONS
  // ========================

  async getClasses() {
    return this.executeQuery('SELECT * FROM classes ORDER BY name');
  }

  async getClassById(id) {
    const result = await this.executeQuery(
      'SELECT * FROM classes WHERE id = $1',
      [id]
    );
    return result[0] || null;
  }

  async getClassesByTeacher(teacherId) {
    return this.executeQuery(
      'SELECT * FROM classes WHERE teacher_id = $1 ORDER BY name',
      [teacherId]
    );
  }

  async addClass(classData) {
    const result = await this.executeQuery(
      `INSERT INTO classes (name, level, teacher_id, room, capacity, academic_year, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        classData.name,
        classData.level,
        classData.teacherId,
        classData.room,
        classData.capacity,
        classData.academicYear,
        classData.status || 'active'
      ]
    );
    return result[0];
  }

  async updateClass(id, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(id);
    
    const query = `UPDATE classes SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await this.executeQuery(query, values);
    return result[0];
  }

  async deleteClass(id) {
    await this.executeQuery('DELETE FROM classes WHERE id = $1', [id]);
    return true;
  }

  // ========================
  // GRADES OPERATIONS
  // ========================

  async getGradesByStudent(studentId) {
    return this.executeQuery(
      `SELECT g.*, s.name as subject_name, t.name as teacher_name
       FROM grades g
       JOIN subjects s ON g.subject_id = s.id
       JOIN teachers t ON g.teacher_id = t.id
       WHERE g.student_id = $1
       ORDER BY g.semester DESC, s.name`,
      [studentId]
    );
  }

  async getGradesByClass(classId, subject = null) {
    if (subject) {
      return this.executeQuery(
        `SELECT g.*, st.name as student_name, sb.name as subject_name
         FROM grades g
         JOIN students st ON g.student_id = st.id
         JOIN subjects sb ON g.subject_id = sb.id
         WHERE g.class_id = $1 AND sb.id = $2
         ORDER BY st.nis, g.semester`,
        [classId, subject]
      );
    }
    
    return this.executeQuery(
      `SELECT g.*, st.name as student_name, sb.name as subject_name
       FROM grades g
       JOIN students st ON g.student_id = st.id
       JOIN subjects sb ON g.subject_id = sb.id
       WHERE g.class_id = $1
       ORDER BY st.nis, g.semester`,
      [classId]
    );
  }

  async addGrade(grade) {
    const result = await this.executeQuery(
      `INSERT INTO grades (student_id, class_id, subject_id, teacher_id, score, semester, assessment_date, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        grade.studentId,
        grade.classId,
        grade.subjectId,
        grade.teacherId,
        grade.score,
        grade.semester,
        grade.assessmentDate || new Date().toISOString(),
        grade.notes || ''
      ]
    );
    return result[0];
  }

  async updateGrade(id, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(id);
    
    const query = `UPDATE grades SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await this.executeQuery(query, values);
    return result[0];
  }

  // ========================
  // ATTENDANCE OPERATIONS
  // ========================

  async getAttendanceByStudent(studentId, dateStart = null, dateEnd = null) {
    if (dateStart && dateEnd) {
      return this.executeQuery(
        `SELECT * FROM attendance 
         WHERE student_id = $1 AND attendance_date BETWEEN $2 AND $3
         ORDER BY attendance_date DESC`,
        [studentId, dateStart, dateEnd]
      );
    }
    
    return this.executeQuery(
      'SELECT * FROM attendance WHERE student_id = $1 ORDER BY attendance_date DESC',
      [studentId]
    );
  }

  async getAttendanceByClass(classId, date = null) {
    if (date) {
      return this.executeQuery(
        `SELECT a.*, s.name as student_name, s.nis
         FROM attendance a
         JOIN students s ON a.student_id = s.id
         WHERE a.class_id = $1 AND a.attendance_date = $2
         ORDER BY s.nis`,
        [classId, date]
      );
    }
    
    return this.executeQuery(
      `SELECT a.*, s.name as student_name, s.nis
       FROM attendance a
       JOIN students s ON a.student_id = s.id
       WHERE a.class_id = $1
       ORDER BY a.attendance_date DESC, s.nis`,
      [classId]
    );
  }

  async addAttendance(attendance) {
    const result = await this.executeQuery(
      `INSERT INTO attendance (student_id, class_id, attendance_date, status, time_in, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        attendance.studentId,
        attendance.classId,
        attendance.attendanceDate,
        attendance.status,
        attendance.timeIn || null,
        attendance.notes || ''
      ]
    );
    return result[0];
  }

  // ========================
  // USER OPERATIONS
  // ========================

  async getUserByUsername(username) {
    const result = await this.executeQuery(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    return result[0] || null;
  }

  async getUsers(role = null) {
    if (role) {
      return this.executeQuery(
        'SELECT * FROM users WHERE role = $1 ORDER BY username',
        [role]
      );
    }
    return this.executeQuery('SELECT * FROM users ORDER BY username');
  }

  async addUser(user) {
    const result = await this.executeQuery(
      `INSERT INTO users (username, password, email, name, role, active, last_login)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        user.username,
        user.password,
        user.email,
        user.name,
        user.role,
        user.active !== false,
        null
      ]
    );
    return result[0];
  }

  async updateUser(id, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(id);
    
    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await this.executeQuery(query, values);
    return result[0];
  }
}

// Export untuk Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NeonDatabase;
}
