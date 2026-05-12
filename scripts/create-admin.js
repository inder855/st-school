const { pool } = require('../helpers/db');
const bcrypt = require('bcryptjs');

const createAdmin = async () => {
  try {
    console.log('🔄 Creating admin user...');

    // Hash the password
    const password = 'admin123';
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Insert admin user
    await pool.execute(
      'INSERT IGNORE INTO users (name, email, password) VALUES (?, ?, ?)',
      ['Admin User', 'admin@stschool.com', hashedPassword]
    );

    console.log('✅ Admin user created successfully!');
    console.log('📝 Email: admin@stschool.com');
    console.log('🔑 Password: admin123');

  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    process.exit(0);
  }
};

createAdmin();
