const { userExists, addUser, getUserByEmail, verifyPassword, getAllUsers } = require('../helpers/database');
const { validateEmail, validatePassword, validateName } = require('../helpers/validators');

// Render home page
const getHome = (req, res) => {
  res.render('index', { title: 'Home' });
};

// Get signup form
const getSignup = (req, res) => {
  res.render('signup', { title: 'Sign Up', error: null });
};

// Handle signup
const postSignup = (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  // Validation
  const errors = [];

  if (!validateName(name)) {
    errors.push('Full name must be at least 2 characters');
  }

  if (!validateEmail(email)) {
    errors.push('Please enter a valid email');
  }

  if (!validatePassword(password)) {
    errors.push('Password must be at least 6 characters');
  }

  if (password !== confirmPassword) {
    errors.push('Passwords do not match');
  }

  if (userExists(email)) {
    errors.push('Email already registered');
  }

  // If there are errors, render signup page with errors
  if (errors.length > 0) {
    return res.render('signup', {
      title: 'Sign Up',
      error: errors[0] // Show first error
    });
  }

  // Add user
  try {
    addUser(name, email, password);
    res.render('success', {
      title: 'Success',
      message: 'Account created successfully! You can now login.',
      link: '/login',
      linkText: 'Go to Login'
    });
  } catch (error) {
    res.render('signup', {
      title: 'Sign Up',
      error: 'An error occurred. Please try again.'
    });
  }
};

// Get login form
const getLogin = (req, res) => {
  res.render('login', { title: 'Login', error: null });
};

// Handle login
const postLogin = async (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.render('login', {
      title: 'Login',
      error: 'Email and password are required'
    });
  }

  try {
    // Find user
    const user = await getUserByEmail(email);

    if (!user || !verifyPassword(password, user.password)) {
      return res.render('login', {
        title: 'Login',
        error: 'Invalid email or password'
      });
    }

    // Successful login: create session and redirect to admin dashboard
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email
    };

    return res.redirect('/admin');

    // if you want to use the old success screen instead, uncomment below:
    // res.render('success', {
    //   title: 'Success',
    //   message: `Welcome ${user.name}! You are now logged in.`,
    //   link: '/',
    //   linkText: 'Go to Home'
    // });
  } catch (error) {
    console.error('Login error:', error);
    res.render('login', {
      title: 'Login',
      error: 'An error occurred. Please try again.'
    });
  }
};

module.exports = {
  getHome,
  getSignup,
  postSignup,
  getLogin,
  postLogin
};
