const { pool } = require('../helpers/db');

async function clearTransportData() {
  try {
    console.log('Clearing existing transport data...');
    
    // Clear buses first (due to foreign key constraints)
    await pool.execute('DELETE FROM buses');
    console.log('Cleared buses table');
    
    // Clear transport staff
    await pool.execute('DELETE FROM transport_staff');
    console.log('Cleared transport_staff table');
    
    console.log('Transport data cleared successfully!');
  } catch (error) {
    console.error('Error clearing transport data:', error);
  } finally {
    process.exit(0);
  }
}

clearTransportData();
