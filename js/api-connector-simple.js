// api-connector-simple.js
// Connector langsung ke Couchbase Capella (NO BACKEND NEEDED)
// Upload file saja ke Netlify - semuanya langsung jalan!

class ApiConnectorSimple {
  constructor() {
    // Couchbase Capella Configuration
    this.host = 'svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com';
    this.bucket = 'sd-mudel';
    this.username = 'sd_mudel';
    this.password = 'Dari29$$$';
    
    this.baseUrl = `https://${this.host}`;
    this.auth = btoa(`${this.username}:${this.password}`);
    
    console.log('✅ ApiConnectorSimple initialized');
    console.log(`📍 Couchbase: ${this.host}`);
    console.log('🎯 No backend needed - direct to Couchbase!');
  }

  // ========================
  // QUERY HELPER
  // ========================

  async executeQuery(n1ql) {
    try {
      const response = await fetch(`${this.baseUrl}/query/service`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${this.auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          'statement': n1ql,
          'format': 'json'
        })
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }

      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('❌ Query error:', error);
      return [];
    }
  }

  // ========================
  // STUDENT OPERATIONS
  // ========================

  async getStudents() {
    const n1ql = `SELECT * FROM \`${this.bucket}\` WHERE type = 'student' ORDER BY nis`;
    return await this.executeQuery(n1ql);
  }

  async addStudent(data) {
    const docId = `student_${Date.now()}`;
    const n1ql = `
      INSERT INTO \`${this.bucket}\` 
      (KEY, VALUE) 
      VALUES ('${docId}', {
        'type': 'student',
        'nis': '${data.nis}',
        'name': '${data.name}',
        'class': '${data.class}',
        'email': '${data.email}',
        'phone': '${data.phone}',
        'createdAt': '${new Date().toISOString()}'
      })
    `;
    
    const result = await this.executeQuery(n1ql);
    return { id: docId, ...data };
  }

  async deleteStudent(nis) {
    const n1ql = `DELETE FROM \`${this.bucket}\` WHERE type = 'student' AND nis = '${nis}'`;
    await this.executeQuery(n1ql);
    return true;
  }

  async updateStudent(nis, data) {
    const n1ql = `
      UPDATE \`${this.bucket}\` 
      SET name = '${data.name}', 
          class = '${data.class}', 
          email = '${data.email}',
          phone = '${data.phone}',
          updatedAt = '${new Date().toISOString()}'
      WHERE type = 'student' AND nis = '${nis}'
    `;
    
    await this.executeQuery(n1ql);
    return { nis, ...data };
  }

  // ========================
  // TEACHER OPERATIONS
  // ========================

  async getTeachers() {
    const n1ql = `SELECT * FROM \`${this.bucket}\` WHERE type = 'teacher' ORDER BY nip`;
    return await this.executeQuery(n1ql);
  }

  async addTeacher(data) {
    const docId = `teacher_${Date.now()}`;
    const n1ql = `
      INSERT INTO \`${this.bucket}\` 
      (KEY, VALUE) 
      VALUES ('${docId}', {
        'type': 'teacher',
        'nip': '${data.nip}',
        'name': '${data.name}',
        'subject': '${data.subject}',
        'email': '${data.email}',
        'phone': '${data.phone}',
        'createdAt': '${new Date().toISOString()}'
      })
    `;
    
    await this.executeQuery(n1ql);
    return { id: docId, ...data };
  }

  async deleteTeacher(nip) {
    const n1ql = `DELETE FROM \`${this.bucket}\` WHERE type = 'teacher' AND nip = '${nip}'`;
    await this.executeQuery(n1ql);
    return true;
  }

  // ========================
  // CLASS OPERATIONS
  // ========================

  async getClasses() {
    const n1ql = `SELECT * FROM \`${this.bucket}\` WHERE type = 'class' ORDER BY name`;
    return await this.executeQuery(n1ql);
  }

  async addClass(data) {
    const docId = `class_${Date.now()}`;
    const n1ql = `
      INSERT INTO \`${this.bucket}\` 
      (KEY, VALUE) 
      VALUES ('${docId}', {
        'type': 'class',
        'name': '${data.name}',
        'level': '${data.level}',
        'teacher': '${data.teacher}',
        'room': '${data.room}',
        'createdAt': '${new Date().toISOString()}'
      })
    `;
    
    await this.executeQuery(n1ql);
    return { id: docId, ...data };
  }

  // ========================
  // AUTHENTICATION
  // ========================

  async loginUser(username, password) {
    // Hardcoded demo users (replace with proper auth later)
    const users = {
      'admin': { password: 'admin123', role: 'admin' },
      '123456789': { password: 'guru123', role: 'teacher' }, // NIP
      '0001': { password: 'password123', role: 'student' } // NIS
    };

    const user = users[username];
    if (user && user.password === password) {
      const token = btoa(username);
      localStorage.setItem('token', token);
      localStorage.setItem('username', username);
      localStorage.setItem('role', user.role);
      return { success: true, role: user.role };
    }

    return { success: false, error: 'Invalid credentials' };
  }

  async logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    return true;
  }

  // ========================
  // HEALTH CHECK
  // ========================

  async checkHealth() {
    try {
      const response = await fetch(`${this.baseUrl}/pools`, {
        headers: {
          'Authorization': `Basic ${this.auth}`
        }
      });

      if (response.ok) {
        console.log('✅ Couchbase connection OK');
        return { status: 'ok' };
      } else {
        console.error('❌ Couchbase connection failed');
        return { status: 'error' };
      }
    } catch (error) {
      console.error('❌ Connection test failed:', error);
      return { status: 'error', error: error.message };
    }
  }
}

// Initialize global instance
const api = new ApiConnectorSimple();
