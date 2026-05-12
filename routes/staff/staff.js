const express = require('express');
const router = express.Router();
const {
  getStaff,
  postAddStaff,
  getCleaners,
  postAddCleaner,
  getTransport,
  postAddTransportStaff,
  postAddBus
} = require('../../controllers/staff/staffController');

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  } else {
    return res.redirect('/admin/login');
  }
};

// Staff routes
router.get('/staff', requireAuth, getStaff);
router.post('/staff/add', requireAuth, postAddStaff);

// Cleaner routes
router.get('/cleaners', requireAuth, getCleaners);
router.post('/cleaners/add', requireAuth, postAddCleaner);

// Transport routes
router.get('/transport', requireAuth, getTransport);
router.post('/transport/staff/add', requireAuth, postAddTransportStaff);
router.post('/transport/bus/add', requireAuth, postAddBus);

module.exports = router;