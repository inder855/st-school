const { pool } = require('../../helpers/db');
const { getUserByEmail, verifyPassword, addUser, updateUser } = require('../../helpers/database');

const getAdminLogin = (req, res) => {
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
    const user = await getUserByEmail(email);

    if (!user || !verifyPassword(password, user.password)) {
      return res.render('admin-login', {
        title: 'Admin Login',
        error: 'Invalid credentials'
      });
    }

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
      stats
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.render('admin', {
      title: 'Admin Dashboard',
      user: req.session.user,
      message: 'Welcome to the admin dashboard!',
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
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.render('admin/signup', {
        title: 'Add Admin User',
        user: req.session.user,
        error: 'User with this email already exists'
      });
    }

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
    const user = await getUserByEmail(req.session.user.email);
    if (!user) {
      return res.render('admin/profile', {
        title: 'Admin Profile',
        user: req.session.user,
        message: null,
        error: 'User not found'
      });
    }

    if (!verifyPassword(currentPassword, user.password)) {
      return res.render('admin/profile', {
        title: 'Admin Profile',
        user: req.session.user,
        message: null,
        error: 'Current password is incorrect'
      });
    }

    if (newPassword !== confirmPassword) {
      return res.render('admin/profile', {
        title: 'Admin Profile',
        user: req.session.user,
        message: null,
        error: 'New passwords do not match'
      });
    }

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