const mysql = require('mysql2/promise');
require('dotenv').config();

// Create connection pool for better performance
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'st-school',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ MySQL Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ MySQL Database connection failed:', error.message);
    return false;
  }
};

// Initialize database and create tables
const initializeDatabase = async () => {
  try {
    // Create users table if it doesn't exist
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createUsersTable);
    console.log('✅ Users table initialized');

    // Create students table
    const createStudentsTable = `
      CREATE TABLE IF NOT EXISTS students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        student_id VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE,
        phone VARCHAR(20),
        date_of_birth DATE,
        gender ENUM('Male', 'Female', 'Other') NOT NULL,
        address TEXT,
        parent_name VARCHAR(255),
        parent_phone VARCHAR(20),
        parent_email VARCHAR(255),
        class VARCHAR(50),
        section VARCHAR(10),
        admission_date DATE DEFAULT (CURRENT_DATE),
        status ENUM('Active', 'Inactive', 'Graduated', 'Transferred') DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createStudentsTable);
    console.log('✅ Students table initialized');

    // Create nursery_students table
    const createNurseryTable = `
      CREATE TABLE IF NOT EXISTS nursery_students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        student_id VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE,
        phone VARCHAR(20),
        date_of_birth DATE,
        gender ENUM('Male', 'Female', 'Other') NOT NULL,
        address TEXT,
        parent_name VARCHAR(255),
        parent_phone VARCHAR(20),
        parent_email VARCHAR(255),
        program VARCHAR(100) DEFAULT 'Nursery +12',
        admission_date DATE DEFAULT (CURRENT_DATE),
        status ENUM('Active', 'Inactive', 'Completed') DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createNurseryTable);
    console.log('✅ Nursery students table initialized');

    // Create staff table
    const createStaffTable = `
      CREATE TABLE IF NOT EXISTS staff (
        id INT AUTO_INCREMENT PRIMARY KEY,
        staff_id VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        phone VARCHAR(20),
        date_of_birth DATE,
        gender ENUM('Male', 'Female', 'Other') NOT NULL,
        address TEXT,
        designation VARCHAR(100) NOT NULL,
        department VARCHAR(100),
        salary DECIMAL(10,2),
        joining_date DATE DEFAULT (CURRENT_DATE),
        qualification VARCHAR(255),
        experience_years INT DEFAULT 0,
        status ENUM('Active', 'Inactive', 'Terminated') DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createStaffTable);
    console.log('✅ Staff table initialized');

    // Create cleaners table
    const createCleanersTable = `
      CREATE TABLE IF NOT EXISTS cleaners (
        id INT AUTO_INCREMENT PRIMARY KEY,
        cleaner_id VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE,
        phone VARCHAR(20),
        date_of_birth DATE,
        gender ENUM('Male', 'Female', 'Other') NOT NULL,
        address TEXT,
        shift ENUM('Morning', 'Afternoon', 'Night', 'Full Day') DEFAULT 'Full Day',
        salary DECIMAL(10,2),
        joining_date DATE DEFAULT (CURRENT_DATE),
        assigned_areas TEXT,
        status ENUM('Active', 'Inactive', 'Terminated') DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createCleanersTable);
    console.log('✅ Cleaners table initialized');

    // Create transport_staff table
    const createTransportStaffTable = `
      CREATE TABLE IF NOT EXISTS transport_staff (
        id INT AUTO_INCREMENT PRIMARY KEY,
        staff_id VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE,
        phone VARCHAR(20),
        date_of_birth DATE,
        gender ENUM('Male', 'Female', 'Other') NOT NULL,
        address TEXT,
        designation ENUM('Driver', 'Conductor', 'Supervisor') NOT NULL,
        license_number VARCHAR(50),
        license_expiry DATE,
        salary DECIMAL(10,2),
        joining_date DATE DEFAULT (CURRENT_DATE),
        assigned_bus INT,
        status ENUM('Active', 'Inactive', 'Terminated') DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createTransportStaffTable);
    console.log('✅ Transport staff table initialized');

    // Create buses table
    const createBusesTable = `
      CREATE TABLE IF NOT EXISTS buses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        bus_number VARCHAR(50) UNIQUE NOT NULL,
        bus_model VARCHAR(100),
        capacity INT NOT NULL,
        driver_id INT,
        conductor_id INT,
        route VARCHAR(255),
        status ENUM('Active', 'Maintenance', 'Inactive') DEFAULT 'Active',
        registration_number VARCHAR(50),
        insurance_expiry DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createBusesTable);
    console.log('✅ Buses table initialized');

    // Create class_schedules table
    const createSchedulesTable = `
      CREATE TABLE IF NOT EXISTS class_schedules (
        id INT AUTO_INCREMENT PRIMARY KEY,
        teacher_id INT NOT NULL,
        teacher_name VARCHAR(255) NOT NULL,
        class VARCHAR(50) NOT NULL,
        section VARCHAR(10),
        subject VARCHAR(100) NOT NULL,
        day_of_week ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NOT NULL,
        start_time TIME NOT NULL,
        end_time TIME NOT NULL,
        room_number VARCHAR(20),
        status ENUM('Active', 'Inactive') DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createSchedulesTable);
    console.log('✅ Class schedules table initialized');

    // Create school_settings table
    const createSettingsTable = `
      CREATE TABLE IF NOT EXISTS school_settings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        school_name VARCHAR(255) NOT NULL DEFAULT 'St School',
        school_location TEXT,
        school_logo VARCHAR(255),
        school_time_start TIME DEFAULT '08:00:00',
        school_time_end TIME DEFAULT '15:00:00',
        contact_number VARCHAR(20),
        email_address VARCHAR(255),
        address TEXT,
        website VARCHAR(255),
        established_year YEAR,
        principal_name VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await pool.execute(createSettingsTable);

    // Insert default school settings if not exists
    const insertSettings = `
      INSERT INTO school_settings (school_name, school_location, contact_number, email_address)
      VALUES ('St School', 'Your Location', '+91-XXXXXXXXXX', 'info@stschool.com')
      ON DUPLICATE KEY UPDATE school_name = VALUES(school_name)
    `;

    await pool.execute(insertSettings);
    console.log('✅ School settings table initialized');

    // Create gallery_images table
    const createGalleryTable = `
      CREATE TABLE IF NOT EXISTS gallery_images (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        category ENUM('campus', 'events', 'sports', 'academics') NOT NULL,
        filename VARCHAR(255) NOT NULL,
        original_filename VARCHAR(255) NOT NULL,
        file_size INT NOT NULL,
        mime_type VARCHAR(100) NOT NULL,
        uploaded_by VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        is_active BOOLEAN DEFAULT TRUE
      )
    `;

    await pool.execute(createGalleryTable);
    console.log('✅ Gallery images table initialized');

    // Add indexes for better performance - MySQL doesn't support IF NOT EXISTS for indexes
    try {
      await pool.execute('CREATE INDEX idx_gallery_category ON gallery_images(category)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.log('⚠️ Warning: Could not create gallery_category index:', error.message);
      }
    }
    
    try {
      await pool.execute('CREATE INDEX idx_gallery_active ON gallery_images(is_active)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.log('⚠️ Warning: Could not create gallery_active index:', error.message);
      }
    }
    
    try {
      await pool.execute('CREATE INDEX idx_gallery_created_at ON gallery_images(created_at)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.log('⚠️ Warning: Could not create gallery_created_at index:', error.message);
      }
    }
    
    console.log('✅ Gallery table indexes created');

    console.log('✅ Database tables initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    throw error;
  }
};

// Export the pool and helper functions
module.exports = {
  pool,
  testConnection,
  initializeDatabase
};
