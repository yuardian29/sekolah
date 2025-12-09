// create-tables.js
// Create collections dan indexes untuk Couchbase Capella
// Jalankan: node create-tables.js

const couchbase = require('couchbase');

async function createTables() {
  try {
    console.log('🚀 Creating tables/collections...\n');

    // Connection credentials
    const connStr = 'couchbases://svc-dqis-node-001.doh0fri5c6ousk.cloud.couchbase.com';
    const username = 'sd_mudel';
    const password = 'Dari29$$$';
    const bucketName = 'sd-mudel';

    // Connect to cluster
    console.log('🔌 Connecting to Couchbase Capella...');
    const cluster = await couchbase.connect(connStr, {
      username: username,
      password: password,
      timeoutOptions: {
        connectTimeout: 10000
      }
    });

    const bucket = cluster.bucket(bucketName);
    const collectionMgr = bucket.collections();

    console.log('✅ Connected!\n');

    // Define collections to create
    const collections = [
      { scope: '_default', name: 'students' },
      { scope: '_default', name: 'teachers' },
      { scope: '_default', name: 'classes' },
      { scope: '_default', name: 'subjects' },
      { scope: '_default', name: 'schedules' },
      { scope: '_default', name: 'grades' },
      { scope: '_default', name: 'attendance' },
      { scope: '_default', name: 'assignments' },
      { scope: '_default', name: 'announcements' },
      { scope: '_default', name: 'users' }
    ];

    // Create collections
    console.log('📋 Creating collections...');
    for (const col of collections) {
      try {
        await collectionMgr.createCollection(
          new couchbase.CollectionSpec({
            name: col.name,
            scopeName: col.scope
          })
        );
        console.log(`  ✅ Collection created: ${col.scope}.${col.name}`);
      } catch (error) {
        if (error.message.includes('already exists')) {
          console.log(`  ℹ️  Collection already exists: ${col.scope}.${col.name}`);
        } else {
          console.error(`  ❌ Error creating ${col.name}:`, error.message);
        }
      }
    }

    console.log('\n📊 Creating indexes...\n');

    // Get cluster manager for indexes
    const queryMgr = cluster.query;

    // Define indexes
    const indexes = [
      // Students indexes
      {
        name: 'idx_students_type',
        query: `CREATE INDEX ${bucketName}_students_type ON ${bucketName}._default.students(type)`
      },
      {
        name: 'idx_students_nis',
        query: `CREATE INDEX ${bucketName}_students_nis ON ${bucketName}._default.students(nis)`
      },
      {
        name: 'idx_students_class',
        query: `CREATE INDEX ${bucketName}_students_class ON ${bucketName}._default.students(class)`
      },
      
      // Teachers indexes
      {
        name: 'idx_teachers_type',
        query: `CREATE INDEX ${bucketName}_teachers_type ON ${bucketName}._default.teachers(type)`
      },
      {
        name: 'idx_teachers_nip',
        query: `CREATE INDEX ${bucketName}_teachers_nip ON ${bucketName}._default.teachers(nip)`
      },
      {
        name: 'idx_teachers_subject',
        query: `CREATE INDEX ${bucketName}_teachers_subject ON ${bucketName}._default.teachers(subject)`
      },

      // Classes indexes
      {
        name: 'idx_classes_type',
        query: `CREATE INDEX ${bucketName}_classes_type ON ${bucketName}._default.classes(type)`
      },
      {
        name: 'idx_classes_name',
        query: `CREATE INDEX ${bucketName}_classes_name ON ${bucketName}._default.classes(name)`
      },

      // Grades indexes
      {
        name: 'idx_grades_nis',
        query: `CREATE INDEX ${bucketName}_grades_nis ON ${bucketName}._default.grades(nis)`
      },
      {
        name: 'idx_grades_subject',
        query: `CREATE INDEX ${bucketName}_grades_subject ON ${bucketName}._default.grades(subject)`
      },

      // Attendance indexes
      {
        name: 'idx_attendance_nis',
        query: `CREATE INDEX ${bucketName}_attendance_nis ON ${bucketName}._default.attendance(nis)`
      },
      {
        name: 'idx_attendance_date',
        query: `CREATE INDEX ${bucketName}_attendance_date ON ${bucketName}._default.attendance(date)`
      },

      // Assignments indexes
      {
        name: 'idx_assignments_class',
        query: `CREATE INDEX ${bucketName}_assignments_class ON ${bucketName}._default.assignments(class)`
      },
      {
        name: 'idx_assignments_subject',
        query: `CREATE INDEX ${bucketName}_assignments_subject ON ${bucketName}._default.assignments(subject)`
      },

      // Users indexes
      {
        name: 'idx_users_role',
        query: `CREATE INDEX ${bucketName}_users_role ON ${bucketName}._default.users(role)`
      },
      {
        name: 'idx_users_username',
        query: `CREATE INDEX ${bucketName}_users_username ON ${bucketName}._default.users(username)`
      }
    ];

    // Create indexes
    for (const idx of indexes) {
      try {
        await queryMgr(`${idx.query}`);
        console.log(`  ✅ Index created: ${idx.name}`);
      } catch (error) {
        if (error.message.includes('already exists')) {
          console.log(`  ℹ️  Index already exists: ${idx.name}`);
        } else {
          console.error(`  ❌ Error creating ${idx.name}:`, error.message);
        }
      }
    }

    console.log('\n🎉 All tables and indexes created successfully!\n');

    // Show summary
    console.log('📊 SUMMARY:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Collections created:');
    collections.forEach(col => {
      console.log(`  • ${col.scope}.${col.name}`);
    });
    console.log('\nIndexes created:');
    indexes.forEach(idx => {
      console.log(`  • ${idx.name}`);
    });
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    await cluster.close();

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the function
createTables();
