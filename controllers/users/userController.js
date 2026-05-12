const { getAllUsers } = require('../../helpers/database');

// Get all registered users
const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json({
      success: true,
      message: 'Registered Users',
      count: users.length,
      users
    });
  } catch (error) {
    console.error('Error getting users:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
};

module.exports = {
  getUsers
};