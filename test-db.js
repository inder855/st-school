const { testConnection, initializeDatabase } = require('./helpers/db');

async function testDatabase() {
  console.log('🧪 Testing MySQL Database Connection...\n');

  try {
    // Test connection
    const connected = await testConnection();
    if (!connected) {
      console.log('❌ Database connection failed!');
      console.log('\n💡 Please check:');
      console.log('   1. MySQL server is running');
      console.log('   2. Database "st-school" exists');
      console.log('   3. MySQL credentials in .env file are correct');
      console.log('\n📖 See MYSQL_SETUP.md for setup instructions');
      process.exit(1);
    }

    // Test table creation
    await initializeDatabase();
    console.log('✅ Database setup complete!');

    console.log('\n🚀 You can now run: npm run dev');

  } catch (error) {
    console.error('❌ Database test failed:', error.message);
    process.exit(1);
  }
}

testDatabase();