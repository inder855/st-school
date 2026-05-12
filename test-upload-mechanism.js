const multer = require('multer');
const path = require('path');

// Test the exact same multer configuration as in blog.js
const blogStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const destPath = path.join(__dirname, 'public/uploads/images');
    console.log('📁 Upload destination:', destPath);
    cb(null, destPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const filename = 'blog-' + uniqueSuffix + path.extname(file.originalname);
    console.log('📝 Generated filename:', filename);
    cb(null, filename);
  }
});

const blogUpload = multer({ 
  storage: blogStorage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    console.log('🔍 File filter checking:', file.originalname);
    // Accept images only
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      console.log('❌ File type rejected');
      return cb(new Error('Only image files are allowed!'), false);
    }
    console.log('✅ File type accepted');
    cb(null, true);
  }
});

// Test destination path
const mockFile = { originalname: 'test-upload.jpg' };
blogStorage.destination({}, mockFile, (err, destPath) => {
  if (err) {
    console.error('❌ Destination error:', err);
  } else {
    console.log('✅ Destination path:', destPath);
  }
});

// Test filename generation
blogStorage.filename({}, mockFile, (err, filename) => {
  if (err) {
    console.error('❌ Filename generation error:', err);
  } else {
    console.log('✅ Filename generated successfully:', filename);
  }
});

// Test file filter
blogUpload.fileFilter({}, { originalname: 'test-upload.jpg' }, (err, accept) => {
  if (err) {
    console.error('❌ File filter error:', err);
  } else {
    console.log('✅ File filter result:', accept);
  }
});

console.log('🎯 Multer configuration test complete!');
