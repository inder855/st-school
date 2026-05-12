const { getAllUsers } = require('../helpers/database');

// Get all registered users
const getUsers = (req, res) => {
  const users = getAllUsers();
  res.json({
    success: true,
    message: 'Registered Users',
    count: users.length,
    users: users
  });
};

module.exports = {
  getUsers
};
