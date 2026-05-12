const { pool } = require('../helpers/db');
const { addUser, addStudent, addNurseryStudent, addStaff, addCleaner, addTransportStaff, addBus, addClassSchedule } = require('../helpers/database');

const seed = async () => {
  try {
    console.log('Starting seed process...');

    // Admin user
    const [userCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM users');
    if (userCountRows[0].count === 0) {
      await addUser('Super Admin', 'admin@stschool.com', 'password123');
      console.log('Inserted default admin user (admin@stschool.com | password123)');
    }

    // Students
    const [studentCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM students');
    if (studentCountRows[0].count === 0) {
      await addStudent({ student_id: 'S1001', name: 'Rahul Kumar', email: 'rahul.kumar@example.com', phone: '9876543210', date_of_birth: '2010-06-12', gender: 'Male', address: 'City Area', parent_name: 'Sunil Kumar', parent_phone: '9876543211', parent_email: 'sunil.kumar@example.com', class: '6', section: 'A' });
      await addStudent({ student_id: 'S1002', name: 'Sana Ali', email: 'sana.ali@example.com', phone: '9876543212', date_of_birth: '2011-03-08', gender: 'Female', address: 'Neighborhood', parent_name: 'Ali Khan', parent_phone: '9876543213', parent_email: 'ali.khan@example.com', class: '5', section: 'B' });
      console.log('Inserted sample students');
    }

    // Nursery / +12
    const [nurseryCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM nursery_students');
    if (nurseryCountRows[0].count === 0) {
      await addNurseryStudent({ student_id: 'N2001', name: 'Priya Sharma', email: 'priya.sharma@example.com', phone: '9876543220', date_of_birth: '2009-04-20', gender: 'Female', address: 'Park Road', parent_name: 'Vikram Sharma', parent_phone: '9876543221', parent_email: 'vikram.sharma@example.com' });
      await addNurseryStudent({ student_id: 'N2002', name: 'Aman Verma', email: 'aman.verma@example.com', phone: '9876543222', date_of_birth: '2008-12-11', gender: 'Male', address: 'Main Street', parent_name: 'Sunita Verma', parent_phone: '9876543223', parent_email: 'sunita.verma@example.com' });
      console.log('Inserted sample nursery students');
    }

    // Staff
    const [staffCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM staff');
    if (staffCountRows[0].count === 0) {
      await addStaff({ staff_id: 'T3001', name: 'Anita Rao', email: 'anita.rao@example.com', phone: '9876500001', date_of_birth: '1985-02-10', gender: 'Female', address: 'River Road', designation: 'Teacher', department: 'Math', salary: 40000, qualification: 'MSc', experience_years: 8, profile_image: '/images/staff-anita.jpg' });
      await addStaff({ staff_id: 'T3002', name: 'Rohit Singh', email: 'rohit.singh@example.com', phone: '9876500002', date_of_birth: '1980-08-25', gender: 'Male', address: 'Lake View', designation: 'Admin', department: 'Administration', salary: 30000, qualification: 'MBA', experience_years: 10, profile_image: '/images/staff-rohit.jpg' });
      console.log('Inserted sample staff');
    }

    // Cleaners
    const [cleanerCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM cleaners');
    if (cleanerCountRows[0].count === 0) {
      await addCleaner({ cleaner_id: 'C4001', name: 'Bhola Paswan', email: 'bhola.paswan@example.com', phone: '9876600001', date_of_birth: '1975-11-10', gender: 'Male', address: 'Market Road', shift: 'Morning', salary: 12000, assigned_areas: 'Classrooms, Hall' });
      await addCleaner({ cleaner_id: 'C4002', name: 'Laxmi Devi', email: 'laxmi.devi@example.com', phone: '9876600002', date_of_birth: '1982-07-14', gender: 'Female', address: 'Garden Street', shift: 'Night', salary: 12000, assigned_areas: 'Toilets, Entrances' });
      console.log('Inserted sample cleaners');
    }

    // Buses
    const [busCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM buses');
    if (busCountRows[0].count === 0) {
      await addBus({ bus_number: 'B501', bus_model: 'Toyota Coaster', capacity: 25, route: 'North Loop', image: '/images/bus-toyota.jpg', registration_number: 'UP32AB1234', insurance_expiry: '2027-12-31' });
      await addBus({ bus_number: 'B502', bus_model: 'Force Traveller', capacity: 20, route: 'South Loop', image: '/images/bus-force.jpg', registration_number: 'UP32AB5678', insurance_expiry: '2028-03-31' });
      console.log('Inserted sample buses');
    }

    // Transport staff
    const [transportCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM transport_staff');
    if (transportCountRows[0].count === 0) {
      await addTransportStaff({ staff_id: 'TR5001', name: 'Ashok Kumar', email: 'ashok.kumar@example.com', phone: '9876700001', date_of_birth: '1978-05-05', gender: 'Male', address: 'Sector 1', designation: 'Driver', license_number: 'DL-123456', license_expiry: '2026-10-15', salary: 18000 });
      await addTransportStaff({ staff_id: 'TR5002', name: 'Sunil Ghosh', email: 'sunil.ghosh@example.com', phone: '9876700002', date_of_birth: '1983-09-30', gender: 'Male', address: 'Sector 2', designation: 'Conductor', license_number: 'DL-654321', license_expiry: '2026-11-20', salary: 15000 });
      console.log('Inserted sample transport staff');
    }

    // Class schedules
    const [scheduleCountRows] = await pool.execute('SELECT COUNT(*) AS count FROM class_schedules');
    if (scheduleCountRows[0].count === 0) {
      await addClassSchedule({ teacher_id: 1, teacher_name: 'Anita Rao', class: '6', section: 'A', subject: 'Math', day_of_week: 'Monday', start_time: '09:00:00', end_time: '10:00:00', room_number: '101' });
      await addClassSchedule({ teacher_id: 2, teacher_name: 'Rohit Singh', class: '5', section: 'B', subject: 'English', day_of_week: 'Tuesday', start_time: '10:00:00', end_time: '11:00:00', room_number: '102' });
      console.log('Inserted sample class schedules');
    }

    console.log('Seed process complete.');
    process.exit(0);
  } catch (error) {
    console.error('Seed process failed:', error);
    process.exit(1);
  }
};

seed();
