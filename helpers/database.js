const { pool } = require('./db');
const bcrypt = require('bcryptjs');

// Check if user exists by email
const userExists = async (email) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email.toLowerCase()]
    );
    return rows.length > 0;
  } catch (error) {
    console.error('Error checking user existence:', error);
    return false;
  }
};

// Get user by email
const getUserByEmail = async (email) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email.toLowerCase()]
    );
    return rows[0] || null;
  } catch (error) {
    console.error('Error getting user by email:', error);
    return null;
  }
};

// Add new user
const addUser = async (name, email, password) => {
  try {
    const hashedPassword = bcrypt.hashSync(password, 10);

    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email.toLowerCase(), hashedPassword]
    );

    return {
      id: result.insertId,
      name,
      email: email.toLowerCase()
    };
  } catch (error) {
    console.error('Error adding user:', error);
    throw error;
  }
};

// Verify password
const verifyPassword = (plainPassword, hashedPassword) => {
  return bcrypt.compareSync(plainPassword, hashedPassword);
};

// Get all users (without passwords)
const getAllUsers = async () => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  } catch (error) {
    console.error('Error getting all users:', error);
    return [];
  }
};

// Get user by ID
const getUserById = async (id) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, email, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  } catch (error) {
    console.error('Error getting user by ID:', error);
    return null;
  }
};

// Update user
const updateUser = async (id, updates) => {
  try {
    const fields = [];
    const values = [];

    if (updates.name) {
      fields.push('name = ?');
      values.push(updates.name);
    }

    if (updates.email) {
      fields.push('email = ?');
      values.push(updates.email.toLowerCase());
    }

    if (updates.password) {
      const hashedPassword = bcrypt.hashSync(updates.password, 10);
      fields.push('password = ?');
      values.push(hashedPassword);
    }

    if (fields.length === 0) return null;

    values.push(id);

    const [result] = await pool.execute(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return result.affectedRows > 0;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

// Delete user
const deleteUser = async (id) => {
  try {
    const [result] = await pool.execute(
      'DELETE FROM users WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};

// ==================== STUDENT CRUD ====================

// Get all students
const getAllStudents = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students ORDER BY created_at DESC');
    return rows;
  } catch (error) {
    console.error('Error getting all students:', error);
    return [];
  }
};

// Get student by ID
const getStudentById = async (id) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [id]);
    return rows[0] || null;
  } catch (error) {
    console.error('Error getting student by ID:', error);
    return null;
  }
};

// Add new student
const addStudent = async (studentData) => {
  try {
    const { student_id, name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email, class: className, section } = studentData;
    const [result] = await pool.execute(
      'INSERT INTO students (student_id, name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email, class, section) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [student_id, name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email, className, section]
    );
    return { id: result.insertId, ...studentData };
  } catch (error) {
    console.error('Error adding student:', error);
    throw error;
  }
};

// Update student
const updateStudent = async (id, studentData) => {
  try {
    const { name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email, class: className, section, status } = studentData;
    await pool.execute(
      'UPDATE students SET name = ?, email = ?, phone = ?, date_of_birth = ?, gender = ?, address = ?, parent_name = ?, parent_phone = ?, parent_email = ?, class = ?, section = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email, className, section, status, id]
    );
    return true;
  } catch (error) {
    console.error('Error updating student:', error);
    throw error;
  }
};

// Delete student
const deleteStudent = async (id) => {
  try {
    await pool.execute('DELETE FROM students WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('Error deleting student:', error);
    throw error;
  }
};

// ==================== NURSERY STUDENT CRUD ====================

// Get all nursery students
const getAllNurseryStudents = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM nursery_students ORDER BY created_at DESC');
    return rows;
  } catch (error) {
    console.error('Error getting all nursery students:', error);
    return [];
  }
};

// Add nursery student
const addNurseryStudent = async (studentData) => {
  try {
    const { student_id, name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email } = studentData;
    const [result] = await pool.execute(
      'INSERT INTO nursery_students (student_id, name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [student_id, name, email, phone, date_of_birth, gender, address, parent_name, parent_phone, parent_email]
    );
    return { id: result.insertId, ...studentData };
  } catch (error) {
    console.error('Error adding nursery student:', error);
    throw error;
  }
};

// ==================== STAFF CRUD ====================

// Get all staff
const getAllStaff = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM staff ORDER BY created_at DESC');
    return rows;
  } catch (error) {
    console.error('Error getting all staff:', error);
    return [];
  }
};

// Add staff
const addStaff = async (staffData) => {
  try {
    const { staff_id, name, email, phone, date_of_birth, gender, address, designation, department, salary, qualification, experience_years, profile_image } = staffData;
    const [result] = await pool.execute(
      'INSERT INTO staff (staff_id, name, email, phone, date_of_birth, gender, address, designation, department, salary, qualification, experience_years, profile_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [staff_id, name, email, phone, date_of_birth, gender, address, designation, department, salary, qualification, experience_years, profile_image]
    );
    return { id: result.insertId, ...staffData };
  } catch (error) {
    console.error('Error adding staff:', error);
    throw error;
  }
};

// ==================== CLEANER CRUD ====================

// Get all cleaners
const getAllCleaners = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM cleaners ORDER BY created_at DESC');
    return rows;
  } catch (error) {
    console.error('Error getting all cleaners:', error);
    return [];
  }
};

// Add cleaner
const addCleaner = async (cleanerData) => {
  try {
    const { cleaner_id, name, email, phone, date_of_birth, gender, address, shift, salary, assigned_areas } = cleanerData;
    const [result] = await pool.execute(
      'INSERT INTO cleaners (cleaner_id, name, email, phone, date_of_birth, gender, address, shift, salary, assigned_areas) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [cleaner_id, name, email, phone, date_of_birth, gender, address, shift, salary, assigned_areas]
    );
    return { id: result.insertId, ...cleanerData };
  } catch (error) {
    console.error('Error adding cleaner:', error);
    throw error;
  }
};

// ==================== TRANSPORT STAFF CRUD ====================

// Get all transport staff
const getAllTransportStaff = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM transport_staff ORDER BY created_at DESC');
    return rows;
  } catch (error) {
    console.error('Error getting all transport staff:', error);
    return [];
  }
};

// Add transport staff
const addTransportStaff = async (staffData) => {
  try {
    const { staff_id, name, email, phone, date_of_birth, gender, address, designation, license_number, license_expiry, salary } = staffData;
    const [result] = await pool.execute(
      'INSERT INTO transport_staff (staff_id, name, email, phone, date_of_birth, gender, address, designation, license_number, license_expiry, salary) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [staff_id, name, email, phone, date_of_birth, gender, address, designation, license_number, license_expiry, salary]
    );
    return { id: result.insertId, ...staffData };
  } catch (error) {
    console.error('Error adding transport staff:', error);
    throw error;
  }
};

// ==================== BUS CRUD ====================

// Get all buses
const getAllBuses = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM buses ORDER BY created_at DESC');
    return rows;
  } catch (error) {
    console.error('Error getting all buses:', error);
    return [];
  }
};

// Add bus
const addBus = async (busData) => {
  try {
    const { bus_number, bus_model, capacity, route, image, registration_number, insurance_expiry } = busData;
    const [result] = await pool.execute(
      'INSERT INTO buses (bus_number, bus_model, capacity, route, image, registration_number, insurance_expiry) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [bus_number, bus_model, capacity, route, image, registration_number, insurance_expiry]
    );
    return { id: result.insertId, ...busData };
  } catch (error) {
    console.error('Error adding bus:', error);
    throw error;
  }
};

// ==================== CLASS SCHEDULE CRUD ====================

// Get all class schedules
const getAllClassSchedules = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM class_schedules ORDER BY day_of_week, start_time');
    return rows;
  } catch (error) {
    console.error('Error getting all class schedules:', error);
    return [];
  }
};

// Add class schedule
const addClassSchedule = async (scheduleData) => {
  try {
    const { teacher_id, teacher_name, class: className, section, subject, day_of_week, start_time, end_time, room_number } = scheduleData;
    const [result] = await pool.execute(
      'INSERT INTO class_schedules (teacher_id, teacher_name, class, section, subject, day_of_week, start_time, end_time, room_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [teacher_id, teacher_name, className, section, subject, day_of_week, start_time, end_time, room_number]
    );
    return { id: result.insertId, ...scheduleData };
  } catch (error) {
    console.error('Error adding class schedule:', error);
    throw error;
  }
};

// ==================== SCHOOL SETTINGS CRUD ====================

// Get school settings
const getSchoolSettings = async () => {
  try {
    const [rows] = await pool.execute('SELECT * FROM school_settings LIMIT 1');
    return rows[0] || null;
  } catch (error) {
    console.error('Error getting school settings:', error);
    return null;
  }
};

// Update school settings
const updateSchoolSettings = async (settingsData) => {
  try {
    const { school_name, school_location, school_logo, playground_image, school_time_start, school_time_end, contact_number, email_address, address, website, established_year, principal_name } = settingsData;
    await pool.execute(
      'UPDATE school_settings SET school_name = ?, school_location = ?, school_logo = ?, playground_image = ?, school_time_start = ?, school_time_end = ?, contact_number = ?, email_address = ?, address = ?, website = ?, established_year = ?, principal_name = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1',
      [school_name, school_location, school_logo, playground_image, school_time_start, school_time_end, contact_number, email_address, address, website, established_year, principal_name]
    );
    return true;
  } catch (error) {
    console.error('Error updating school settings:', error);
    throw error;
  }
};

module.exports = {
  // Existing exports
  userExists,
  getUserByEmail,
  addUser,
  verifyPassword,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,

  // New exports
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,

  getAllNurseryStudents,
  addNurseryStudent,

  getAllStaff,
  addStaff,

  getAllCleaners,
  addCleaner,

  getAllTransportStaff,
  addTransportStaff,

  getAllBuses,
  addBus,

  getAllClassSchedules,
  addClassSchedule,

  getSchoolSettings,
  updateSchoolSettings
};

