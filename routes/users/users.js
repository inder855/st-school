const express = require('express');
const router = express.Router();
const { getUsers } = require('../../controllers/users/userController');

// Get all users
router.get('/', getUsers);

module.exports = router;