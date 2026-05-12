const { pool } = require('../helpers/db');

async function seedTransportData() {
  try {
    console.log('Seeding transport data...');

    // Insert 5 Drivers
    const drivers = [
      {
        staff_id: 'DRV001',
        name: 'Rajesh Kumar',
        email: 'rajesh.driver@stschool.edu',
        phone: '+91-98765-43210',
        date_of_birth: '1985-03-15',
        gender: 'Male',
        address: '123 Main Market, City Center',
        designation: 'Driver',
        license_number: 'DL-1985-123456',
        license_expiry: '2025-12-31',
        salary: 25000.00
      },
      {
        staff_id: 'DRV002',
        name: 'Amit Sharma',
        email: 'amit.driver@stschool.edu',
        phone: '+91-98765-43211',
        date_of_birth: '1982-07-22',
        gender: 'Male',
        address: '456 Residential Area, Block A',
        designation: 'Driver',
        license_number: 'DL-1982-789012',
        license_expiry: '2025-06-30',
        salary: 26000.00
      },
      {
        staff_id: 'DRV003',
        name: 'Vikram Singh',
        email: 'vikram.driver@stschool.edu',
        phone: '+91-98765-43212',
        date_of_birth: '1988-11-08',
        gender: 'Male',
        address: '789 Industrial Zone, Phase 2',
        designation: 'Driver',
        license_number: 'DL-1988-345678',
        license_expiry: '2026-03-15',
        salary: 24000.00
      },
      {
        staff_id: 'DRV004',
        name: 'Mohan Lal',
        email: 'mohan.driver@stschool.edu',
        phone: '+91-98765-43213',
        date_of_birth: '1980-05-30',
        gender: 'Male',
        address: '321 Suburban Area, Green Park',
        designation: 'Driver',
        license_number: 'DL-1980-901234',
        license_expiry: '2025-09-30',
        salary: 27000.00
      },
      {
        staff_id: 'DRV005',
        name: 'Suresh Patel',
        email: 'suresh.driver@stschool.edu',
        phone: '+91-98765-43214',
        date_of_birth: '1986-09-18',
        gender: 'Male',
        address: '654 Lake Side, Hill View',
        designation: 'Driver',
        license_number: 'DL-1986-567890',
        license_expiry: '2025-11-15',
        salary: 25500.00
      }
    ];

    // Insert 5 Conductors
    const conductors = [
      {
        staff_id: 'CON001',
        name: 'Anita Verma',
        email: 'anita.conductor@stschool.edu',
        phone: '+91-98765-43215',
        date_of_birth: '1992-04-12',
        gender: 'Female',
        address: '111 Garden Area, Block B',
        designation: 'Conductor',
        license_number: 'DL-1992-111111',
        license_expiry: '2025-08-20',
        salary: 18000.00
      },
      {
        staff_id: 'CON002',
        name: 'Priya Singh',
        email: 'priya.conductor@stschool.edu',
        phone: '+91-98765-43216',
        date_of_birth: '1990-08-25',
        gender: 'Female',
        address: '222 Railway Station Road',
        designation: 'Conductor',
        license_number: 'DL-1990-222222',
        license_expiry: '2025-07-10',
        salary: 17500.00
      },
      {
        staff_id: 'CON003',
        name: 'Kavita Devi',
        email: 'kavita.conductor@stschool.edu',
        phone: '+91-98765-43217',
        date_of_birth: '1991-12-03',
        gender: 'Female',
        address: '333 Civil Lines, Sector 5',
        designation: 'Conductor',
        license_number: 'DL-1991-333333',
        license_expiry: '2025-10-05',
        salary: 18500.00
      },
      {
        staff_id: 'CON004',
        name: 'Meena Kumari',
        email: 'meena.conductor@stschool.edu',
        phone: '+91-98765-43218',
        date_of_birth: '1989-06-15',
        gender: 'Female',
        address: '444 New Market, Shop No. 12',
        designation: 'Conductor',
        license_number: 'DL-1989-444444',
        license_expiry: '2025-12-25',
        salary: 17000.00
      },
      {
        staff_id: 'CON005',
        name: 'Rani Mukherjee',
        email: 'rani.conductor@stschool.edu',
        phone: '+91-98765-43219',
        date_of_birth: '1993-02-28',
        gender: 'Female',
        address: '555 Workers Colony, Street 3',
        designation: 'Conductor',
        license_number: 'DL-1993-555555',
        license_expiry: '2026-01-15',
        salary: 19000.00
      }
    ];

    // Insert all transport staff
    const allStaff = [...drivers, ...conductors];
    
    for (const staff of allStaff) {
      const [result] = await pool.execute(
        `INSERT INTO transport_staff (staff_id, name, email, phone, date_of_birth, gender, address, designation, license_number, license_expiry, salary) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [staff.staff_id, staff.name, staff.email, staff.phone, staff.date_of_birth, staff.gender, staff.address, staff.designation, staff.license_number, staff.license_expiry, staff.salary]
      );
      console.log(`Inserted transport staff: ${staff.name} (${staff.staff_id})`);
    }

    // Get inserted staff IDs
    const [staffResult] = await pool.execute('SELECT id, staff_id, designation FROM transport_staff ORDER BY created_at ASC LIMIT 10');
    const driverIds = staffResult.filter(s => s.designation === 'Driver').slice(0, 5);
    const conductorIds = staffResult.filter(s => s.designation === 'Conductor').slice(0, 5);

    // Insert 5 Buses with connections to drivers and conductors
    const buses = [
      {
        bus_number: 'ST-SCH-001',
        bus_model: 'Tata Motors LPO 1613',
        capacity: 50,
        driver_id: driverIds[0]?.id,
        conductor_id: conductorIds[0]?.id,
        route: 'Main Market -> Railway Station -> Civil Lines -> School',
        image: '/images/campus-transport.svg',
        registration_number: 'HR-26-AB-1234',
        insurance_expiry: '2025-12-31'
      },
      {
        bus_number: 'ST-SCH-002',
        bus_model: 'Ashok Leyland 1613',
        capacity: 45,
        driver_id: driverIds[1]?.id,
        conductor_id: conductorIds[1]?.id,
        route: 'Shastri Nagar -> Patel Colony -> Garden Area -> School',
        image: '/images/campus-transport.svg',
        registration_number: 'HR-26-CD-5678',
        insurance_expiry: '2025-11-30'
      },
      {
        bus_number: 'ST-SCH-003',
        bus_model: 'Eicher 20.15',
        capacity: 40,
        driver_id: driverIds[2]?.id,
        conductor_id: conductorIds[2]?.id,
        route: 'Industrial Area -> Workers Colony -> New Market -> School',
        image: '/images/campus-transport.svg',
        registration_number: 'HR-26-EF-9012',
        insurance_expiry: '2025-10-31'
      },
      {
        bus_number: 'ST-SCH-004',
        bus_model: 'Mahindra Navtruck',
        capacity: 55,
        driver_id: driverIds[3]?.id,
        conductor_id: conductorIds[3]?.id,
        route: 'Green Park -> Lake Side -> Hill View -> School',
        image: '/images/campus-transport.svg',
        registration_number: 'HR-26-GH-3456',
        insurance_expiry: '2026-01-15'
      },
      {
        bus_number: 'ST-SCH-005',
        bus_model: 'Volvo 9100',
        capacity: 60,
        driver_id: driverIds[4]?.id,
        conductor_id: conductorIds[4]?.id,
        route: 'City Center -> Commercial Complex -> School',
        image: '/images/campus-transport.svg',
        registration_number: 'HR-26-IJ-7890',
        insurance_expiry: '2025-09-30',
        status: 'Maintenance'
      }
    ];

    for (const bus of buses) {
      const [result] = await pool.execute(
        `INSERT INTO buses (bus_number, bus_model, capacity, driver_id, conductor_id, route, image, registration_number, insurance_expiry, status) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [bus.bus_number, bus.bus_model, bus.capacity, bus.driver_id || null, bus.conductor_id || null, bus.route, bus.image, bus.registration_number, bus.insurance_expiry, bus.status || 'Active']
      );
      console.log(`Inserted bus: ${bus.bus_number}`);
      
      // Update assigned_bus in transport_staff
      if (bus.driver_id) {
        await pool.execute('UPDATE transport_staff SET assigned_bus = ? WHERE id = ?', [result.insertId, bus.driver_id]);
      }
      if (bus.conductor_id) {
        await pool.execute('UPDATE transport_staff SET assigned_bus = ? WHERE id = ?', [result.insertId, bus.conductor_id]);
      }
    }

    console.log('Transport data seeded successfully!');
    console.log(`- 5 Drivers inserted`);
    console.log(`- 5 Conductors inserted`);
    console.log(`- 5 Buses inserted with staff connections`);
    
  } catch (error) {
    console.error('Error seeding transport data:', error);
  } finally {
    process.exit(0);
  }
}

// Run the seeding
seedTransportData();
