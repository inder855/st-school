const express = require('express');
const router = express.Router();
const {
  getSchedules,
  postAddSchedule,
  getSettings,
  postUpdateSettings
} = require('../../controllers/academic/academicController');

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  } else {
    return res.redirect('/admin/login');
  }
};

// Schedule routes
router.get('/schedules', requireAuth, getSchedules);
router.post('/schedules/add', requireAuth, postAddSchedule);

// Settings routes
router.get('/settings', requireAuth, getSettings);
router.post('/settings/update', requireAuth, postUpdateSettings);

module.exports = router;