const express = require('express');
const router = express.Router();
const {
  getStudents,
  getAddStudent,
  postAddStudent,
  getNursery,
  postAddNurseryStudent
} = require('../../controllers/student/studentController');

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  } else {
    return res.redirect('/admin/login');
  }
};

// Student routes
router.get('/students', requireAuth, getStudents);
router.get('/students/add', requireAuth, getAddStudent);
router.post('/students/add', requireAuth, postAddStudent);

// Nursery routes
router.get('/nursery', requireAuth, getNursery);
router.post('/nursery/add', requireAuth, postAddNurseryStudent);

module.exports = router;