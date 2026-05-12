const express = require('express');
const router = express.Router();
const { getSignup, postSignup, getLogin, postLogin } = require('../../controllers/auth/authController');

// Signup routes
router.get('/signup', getSignup);
router.post('/signup', postSignup);

// Login routes
router.get('/login', getLogin);
router.post('/login', postLogin);

module.exports = router;