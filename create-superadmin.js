const { addUser } = require('./helpers/database');
const { testConnection, initializeDatabase } = require('./helpers/db');

async function createSuperAdmin() {
  try {
    console.log('🔄 Connecting to database...');
    await testConnection();

    console.log('🔄 Initializing database...');
    await initializeDatabase();

    console.log('👤 Creating superadmin user...');

    // Check if superadmin already exists
    const { getUserByEmail } = require('./helpers/database');
    const existingUser = await getUserByEmail('superadmin@stschool.com');

    if (existingUser) {
      console.log('⚠️  Superadmin user already exists!');
      return;
    }

    // Create superadmin user
    const user = await addUser('superadmin', 'superadmin@stschool.com', '123456');

    console.log('✅ Superadmin user created successfully!');
    console.log('📧 Email: superadmin@stschool.com');
    console.log('🔑 Password: 123456');
    console.log('👤 User ID:', user.id);

  } catch (error) {
    console.error('❌ Error creating superadmin:', error);
    process.exit(1);
  }
}

// Run the script
createSuperAdmin();