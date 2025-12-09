// test-neon-connection.js
// Test koneksi ke Neon PostgreSQL

const { Pool } = require('pg');

const connectionString = 'postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

const pool = new Pool({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

async function testConnection() {
  console.log('🔄 Testing Neon PostgreSQL connection...\n');

  try {
    // Test 1: Basic connection
    console.log('📋 Test 1: Connecting to database...');
    const client = await pool.connect();
    console.log('✅ Connection successful!');

    // Test 2: Get current timestamp
    console.log('\n📋 Test 2: Executing query...');
    const result = await client.query('SELECT NOW() as timestamp');
    console.log('✅ Query successful!');
    console.log('   Current time:', result.rows[0].timestamp);

    // Test 3: Check tables
    console.log('\n📋 Test 3: Checking tables...');
    const tablesResult = await client.query(
      `SELECT table_name FROM information_schema.tables 
       WHERE table_schema = 'public' 
       ORDER BY table_name`
    );
    console.log('✅ Tables found:');
    tablesResult.rows.forEach(row => {
      console.log('   -', row.table_name);
    });

    // Test 4: Count records in each table
    console.log('\n📋 Test 4: Counting records...');
    const countResult = await client.query(
      `SELECT 
        'users' as table_name, COUNT(*) as total FROM users
        UNION ALL SELECT 'students', COUNT(*) FROM students
        UNION ALL SELECT 'teachers', COUNT(*) FROM teachers
        UNION ALL SELECT 'classes', COUNT(*) FROM classes
        UNION ALL SELECT 'subjects', COUNT(*) FROM subjects
        UNION ALL SELECT 'grades', COUNT(*) FROM grades
        UNION ALL SELECT 'attendance', COUNT(*) FROM attendance
        UNION ALL SELECT 'announcements', COUNT(*) FROM announcements
        ORDER BY table_name`
    );
    console.log('✅ Record counts:');
    countResult.rows.forEach(row => {
      console.log(`   ${row.table_name}: ${row.total} records`);
    });

    // Test 5: Show sample data
    console.log('\n📋 Test 5: Sample students data...');
    const studentsResult = await client.query(
      'SELECT id, nis, name, class, email FROM students LIMIT 3'
    );
    console.log('✅ Sample students:');
    studentsResult.rows.forEach(student => {
      console.log(`   NIS: ${student.nis}, Name: ${student.name}, Class: ${student.class}`);
    });

    client.release();

    console.log('\n✅ All tests passed! Neon PostgreSQL is properly connected.');
    console.log('\n🎯 Next steps:');
    console.log('   1. npm run start-neon (to start backend server)');
    console.log('   2. Open http://localhost:3000 (in browser)');
    console.log('   3. Login with admin/admin123');

  } catch (error) {
    console.error('❌ Test failed:');
    console.error('   Error:', error.message);
    console.error('\n🔧 Troubleshooting:');
    console.error('   1. Check internet connection');
    console.error('   2. Verify Neon connection string');
    console.error('   3. Ensure firewall allows SSL connections');
    console.error('   4. Run: npm run setup-neon (to create schema)');
  } finally {
    await pool.end();
    console.log('\n🔌 Connection closed.');
    process.exit(0);
  }
}

testConnection();
