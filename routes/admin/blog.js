const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  getBlogPosts,
  getAddBlogPost,
  postAddBlogPost,
  getEditBlogPost,
  postEditBlogPost,
  deleteBlogPost,
  toggleBlogPostStatus
} = require('../../controllers/admin/blogController');

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  } else {
    return res.redirect('/admin/login');
  }
};

// Multer configuration for blog image uploads
const blogStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../public/uploads/images'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'blog-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const blogUpload = multer({ 
  storage: blogStorage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept images only
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  }
});

// Blog routes
router.get('/', requireAuth, getBlogPosts);
router.get('/add', requireAuth, getAddBlogPost);
router.post('/add', requireAuth, blogUpload.single('featured_image'), postAddBlogPost);
router.get('/edit/:id', requireAuth, getEditBlogPost);
router.post('/edit/:id', requireAuth, blogUpload.single('featured_image'), postEditBlogPost);
router.get('/delete/:id', requireAuth, deleteBlogPost);
router.get('/toggle/:id', requireAuth, toggleBlogPostStatus);

module.exports = router;
