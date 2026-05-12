const {
  getAllStaff,
  addStaff,
  getAllCleaners,
  addCleaner,
  getAllTransportStaff,
  addTransportStaff,
  getAllBuses,
  addBus
} = require('../../helpers/database');

// Get all staff
const getStaff = async (req, res) => {
  try {
    const staff = await getAllStaff();
    res.render('admin/staff', {
      title: 'School Staff Management',
      user: req.session.user,
      staff,
      error: null,
      currentPage: 'staff'
    });
  } catch (error) {
    console.error('Error getting staff:', error);
    res.render('admin/staff', {
      title: 'School Staff Management',
      user: req.session.user,
      staff: [],
      error: 'Failed to load staff',
      currentPage: 'staff'
    });
  }
};

// Add staff
const postAddStaff = async (req, res) => {
  try {
    const staffData = req.body;
    await addStaff(staffData);
    res.redirect('/admin/staff');
  } catch (error) {
    console.error('Error adding staff:', error);
    res.status(500).json({ error: 'Failed to add staff' });
  }
};

// Get cleaners
const getCleaners = async (req, res) => {
  try {
    const cleaners = await getAllCleaners();
    res.render('admin/cleaners', {
      title: 'School Cleaners Management',
      user: req.session.user,
      cleaners,
      error: null,
      currentPage: 'cleaners'
    });
  } catch (error) {
    console.error('Error getting cleaners:', error);
    res.render('admin/cleaners', {
      title: 'School Cleaners Management',
      user: req.session.user,
      cleaners: [],
      error: 'Failed to load cleaners',
      currentPage: 'cleaners'
    });
  }
};

// Add cleaner
const postAddCleaner = async (req, res) => {
  try {
    const cleanerData = req.body;
    await addCleaner(cleanerData);
    res.redirect('/admin/cleaners');
  } catch (error) {
    console.error('Error adding cleaner:', error);
    res.status(500).json({ error: 'Failed to add cleaner' });
  }
};

// Get transport staff
const getTransport = async (req, res) => {
  try {
    const transportStaff = await getAllTransportStaff();
    const buses = await getAllBuses();
    res.render('admin/transport', {
      title: 'Transport Staff & Buses',
      user: req.session.user,
      transportStaff,
      buses,
      error: null,
      currentPage: 'transport'
    });
  } catch (error) {
    console.error('Error getting transport data:', error);
    res.render('admin/transport', {
      title: 'Transport Staff & Buses',
      user: req.session.user,
      transportStaff: [],
      buses: [],
      error: 'Failed to load transport data',
      currentPage: 'transport'
    });
  }
};

// Add transport staff
const postAddTransportStaff = async (req, res) => {
  try {
    const staffData = req.body;
    await addTransportStaff(staffData);
    res.redirect('/admin/transport');
  } catch (error) {
    console.error('Error adding transport staff:', error);
    res.status(500).json({ error: 'Failed to add transport staff' });
  }
};

// Add bus
const postAddBus = async (req, res) => {
  try {
    const busData = req.body;
    await addBus(busData);
    res.redirect('/admin/transport');
  } catch (error) {
    console.error('Error adding bus:', error);
    res.status(500).json({ error: 'Failed to add bus' });
  }
};

module.exports = {
  getStaff,
  postAddStaff,
  getCleaners,
  postAddCleaner,
  getTransport,
  postAddTransportStaff,
  postAddBus
};