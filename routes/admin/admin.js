const express = require('express');
const router = express.Router();
const {
  getAdminLogin,
  postAdminLogin,
  getAdminDashboard,
  getAdminLogout,
  getAdminSignup,
  postAdminSignup,
  postUpdateProfile,
  postChangePassword
} = require('../../controllers/admin/adminController');

// Import blog routes
const blogRoutes = require('./blog');

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  } else {
    return res.redirect('/admin/login');
  }
};

// Admin login routes
router.get('/login', getAdminLogin);
router.post('/login', postAdminLogin);

// Protected admin routes
router.get('/', requireAuth, getAdminDashboard);
router.get('/logout', requireAuth, getAdminLogout);

// Signup routes
router.get('/signup', requireAuth, getAdminSignup);
router.post('/signup', requireAuth, postAdminSignup);

// Profile routes
router.post('/profile/update', requireAuth, postUpdateProfile);
router.post('/profile/change-password', requireAuth, postChangePassword);

// Blog routes
router.use('/blog', blogRoutes);

module.exports = router;