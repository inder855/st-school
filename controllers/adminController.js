// Admin controller with authentication
const { pool } = require('../helpers/db');
const { getUserByEmail, verifyPassword, addUser, updateUser } = require('../helpers/database');

const getAdminLogin = (req, res) => {
  // If already logged in, redirect to dashboard
  if (req.session && req.session.user) {
    return res.redirect('/admin');
  }

  res.render('admin-login', {
    title: 'Admin Login',
    error: null
  });
};

const postAdminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user
    const user = await getUserByEmail(email);

    if (!user) {
      return res.render('admin-login', {
        title: 'Admin Login',
        error: 'Invalid credentials'
      });
    }

    // Verify password
    if (!verifyPassword(password, user.password)) {
      return res.render('admin-login', {
        title: 'Admin Login',
        error: 'Invalid credentials'
      });
    }

    // Set session
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email
    };

    res.redirect('/admin');

  } catch (error) {
    console.error('Login error:', error);
    res.render('admin-login', {
      title: 'Admin Login',
      error: 'An error occurred. Please try again.'
    });
  }
};

const getAdminDashboard = async (req, res) => {
  try {
    const statQueries = [
      { key: 'totalUsers', table: 'users' },
      { key: 'totalStudents', table: 'students' },
      { key: 'totalNursery', table: 'nursery_students' },
      { key: 'totalStaff', table: 'staff' },
      { key: 'totalCleaners', table: 'cleaners' },
      { key: 'totalTransportStaff', table: 'transport_staff' },
      { key: 'totalBuses', table: 'buses' },
      { key: 'totalSchedules', table: 'class_schedules' }
    ];

    const stats = {};
    for (const query of statQueries) {
      const [rows] = await pool.execute(`SELECT COUNT(*) AS count FROM ${query.table}`);
      stats[query.key] = rows[0]?.count || 0;
    }

    res.render('admin', {
      title: 'Admin Dashboard',
      user: req.session.user,
      message: 'Welcome to the admin dashboard!',
      currentPage: 'dashboard',
      stats
    });
  } catch (error) {
    console.error('Dashboard load error:', error);
    res.render('admin', {
      title: 'Admin Dashboard',
      user: req.session.user,
      message: 'Welcome to the admin dashboard!',
      currentPage: 'dashboard',
      stats: {
        totalUsers: 0,
        totalStudents: 0,
        totalNursery: 0,
        totalStaff: 0,
        totalCleaners: 0,
        totalTransportStaff: 0,
        totalBuses: 0,
        totalSchedules: 0
      }
    });
  }
};

const getAdminLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
    }
    res.redirect('/admin/login');
  });
};

const getAdminSignup = (req, res) => {
  res.render('admin/signup', {
    title: 'Add Admin User',
    user: req.session.user,
    error: null
  });
};

const postAdminSignup = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.render('admin/signup', {
        title: 'Add Admin User',
        user: req.session.user,
        error: 'User with this email already exists'
      });
    }

    // Add new user
    await addUser(name, email, password);

    res.redirect('/admin');
  } catch (error) {
    console.error('Signup error:', error);
    res.render('admin/signup', {
      title: 'Add Admin User',
      user: req.session.user,
      error: 'Failed to create user. Please try again.'
    });
  }
};

const postUpdateProfile = async (req, res) => {
  const { name, email } = req.body;
  const userId = req.session.user.id;

  try {
    await updateUser(userId, { name, email });
    // Update session
    req.session.user.name = name;
    req.session.user.email = email;

    res.render('admin/profile', {
      title: 'Admin Profile',
      user: req.session.user,
      message: 'Profile updated successfully!',
      error: null
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.render('admin/profile', {
      title: 'Admin Profile',
      user: req.session.user,
      message: null,
      error: 'Failed to update profile. Please try again.'
    });
  }
};

const postChangePassword = async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;
  const userId = req.session.user.id;

  try {
    // Get current user
    const user = await getUserByEmail(req.session.user.email);
    if (!user) {
      return res.render('admin/profile', {
        title: 'Admin Profile',
        user: req.session.user,
        message: null,
        error: 'User not found'
      });
    }

    // Verify current password
    if (!verifyPassword(currentPassword, user.password)) {
      return res.render('admin/profile', {
        title: 'Admin Profile',
        user: req.session.user,
        message: null,
        error: 'Current password is incorrect'
      });
    }

    // Check if new passwords match
    if (newPassword !== confirmPassword) {
      return res.render('admin/profile', {
        title: 'Admin Profile',
        user: req.session.user,
        message: null,
        error: 'New passwords do not match'
      });
    }

    // Update password
    await updateUser(userId, { password: newPassword });

    res.render('admin/profile', {
      title: 'Admin Profile',
      user: req.session.user,
      message: 'Password changed successfully!',
      error: null
    });
  } catch (error) {
    console.error('Password change error:', error);
    res.render('admin/profile', {
      title: 'Admin Profile',
      user: req.session.user,
      message: null,
      error: 'Failed to change password. Please try again.'
    });
  }
};

module.exports = {
  getAdminLogin,
  postAdminLogin,
  getAdminDashboard,
  getAdminLogout,
  getAdminSignup,
  postAdminSignup,
  postUpdateProfile,
  postChangePassword
};
