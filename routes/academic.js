const express = require('express');
const router = express.Router();
const {
  getSchedules,
  postAddSchedule,
  getSettings,
  postUpdateSettings
} = require('../controllers/academicController');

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
router.post('/settings/update', requireAuth, (req, res, next) => {
  const upload = req.upload;
  const uploadFields = upload.fields([
    { name: 'school_logo_file', maxCount: 1 },
    { name: 'playground_image_file', maxCount: 1 }
  ]);
  uploadFields(req, res, (err) => {
    if (err) {
      console.error('File upload error:', err);
      return res.status(400).send('File upload failed');
    }
    next();
  });
}, postUpdateSettings);

module.exports = router;