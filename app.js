const express = require('express');
const session = require('express-session');
const path = require('path');
const multer = require('multer');
const { testConnection, initializeDatabase } = require('./helpers/db');

// Import routes
const authRoutes = require('./routes/auth/auth');
const userRoutes = require('./routes/users/users');
const adminRoutes = require('./routes/admin/admin');
const galleryRoutes = require('./routes/admin-gallery');
const studentRoutes = require('./routes/students/students');
const staffRoutes = require('./routes/staff/staff');
const academicRoutes = require('./routes/academic/academic');
const frontendRoutes = require('./routes/frontend');
const { getHome } = require('./controllers/auth/authController');

const app = express();

// Initialize database connection and tables
const startServer = async () => {
  try {
    // Test database connection
    await testConnection();

    // Initialize database tables
    await initializeDatabase();

    console.log('🚀 Starting server...');

    // Set EJS as template engine
    app.set('view engine', 'ejs');
    app.set('views', path.join(__dirname, 'views'));

    // Middleware
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(express.static(path.join(__dirname, 'public')));

    // Multer configuration for file uploads
    const storage = multer.diskStorage({
      destination: (req, file, cb) => {
        cb(null, path.join(__dirname, 'public', 'images'));
      },
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
      }
    });
    const upload = multer({ storage: storage });

    // Make upload available to routes
    app.use((req, res, next) => {
      req.upload = upload;
      next();
    });

    // Session middleware
    app.use(session({
      secret: process.env.SESSION_SECRET || 'st-school-secret-key',
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: false, // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
      }
    }));

    // Routes
    app.get('/', getHome); // Original home/index at root
    app.use('/', frontendRoutes); // Frontend pages
    app.use('/users', userRoutes);
    app.use('/admin', authRoutes); // Auth routes under /admin
    app.use('/admin', adminRoutes); // Admin dashboard under /admin
    app.use('/admin/gallery', galleryRoutes); // Gallery management under /admin
    app.use('/admin', studentRoutes); // Student routes under /admin
    app.use('/admin', staffRoutes); // Staff routes under /admin
    app.use('/admin', academicRoutes); // Academic routes under /admin

    // Temporary test route for gallery (without authentication)
    app.get('/gallery-test', (req, res) => {
      res.render('gallery-test');
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).render('404', { title: 'Not Found' });
    });

    // Start server with EADDRINUSE fallback
    const basePort = Number(process.env.PORT || 3000);
    const start = (port) => {
      const server = app.listen(port, () => {
        console.log(`✅ Server running on http://localhost:${port}`);
        console.log(`📝 Signup: http://localhost:${port}/signup`);
        console.log(`🔑 Login: http://localhost:${port}/login`);
      });

      server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
          const nextPort = port + 1;
          console.warn(`⚠️ Port ${port} is already in use. Trying ${nextPort}...`);
          start(nextPort);
        } else {
          console.error('❌ Server error:', err);
          process.exit(1);
        }
      });
    };

    start(basePort);

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the application
startServer();
