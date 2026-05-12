const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { pool } = require('../helpers/db');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/images/')
  },
  filename: function (req, file, cb) {
    // Generate unique filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'gallery-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    // Accept only image files
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  }
});

// Gallery management page
router.get('/', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/admin/login');
  }
  res.render('admin-gallery', { 
    user: req.session.user,
    currentPage: 'gallery',
    message: req.query.message || null,
    error: req.query.error || null
  });
});

// Add new image
router.post('/add', upload.single('image'), async (req, res) => {
  if (!req.session.user) {
    return res.redirect('/admin/login');
  }

  try {
    const { title, category, description } = req.body;
    const imageFile = req.file;

    if (!title || !category || !imageFile) {
      return res.redirect('/admin/gallery?error=Please fill all required fields');
    }

    // Save to database
    const insertQuery = `
      INSERT INTO gallery_images (title, description, category, filename, original_filename, file_size, mime_type, uploaded_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(insertQuery, [
      title,
      description || null,
      category,
      imageFile.filename,
      imageFile.originalname,
      imageFile.size,
      imageFile.mimetype,
      req.session.user.name || 'admin'
    ]);

    console.log('New gallery image added to database:', {
      id: result.insertId,
      title,
      category,
      filename: imageFile.filename
    });

    res.redirect('/admin/gallery?message=Image uploaded successfully!');
  } catch (error) {
    console.error('Error uploading image:', error);
    res.redirect('/admin/gallery?error=Error uploading image');
  }
});

// Edit image
router.post('/edit', async (req, res) => {
  if (!req.session.user) {
    return res.redirect('/admin/login');
  }

  try {
    const { id, title, category, description } = req.body;

    if (!id || !title || !category) {
      return res.redirect('/admin/gallery?error=Please fill all required fields');
    }

    // Update in database
    const updateQuery = `
      UPDATE gallery_images 
      SET title = ?, category = ?, description = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    const [result] = await pool.execute(updateQuery, [title, category, description, id]);

    if (result.affectedRows === 0) {
      return res.redirect('/admin/gallery?error=Image not found');
    }

    console.log('Image updated in database:', { id, title, category, description });

    res.redirect('/admin/gallery?message=Image updated successfully!');
  } catch (error) {
    console.error('Error updating image:', error);
    res.redirect('/admin/gallery?error=Error updating image');
  }
});

// Delete image
router.post('/delete/:id', async (req, res) => {
  if (!req.session.user) {
    return res.redirect('/admin/login');
  }

  try {
    const imageId = req.params.id;

    // Get image info from database before deleting
    const [imageRows] = await pool.execute(
      'SELECT filename FROM gallery_images WHERE id = ?',
      [imageId]
    );

    if (imageRows.length === 0) {
      return res.json({ success: false, message: 'Image not found' });
    }

    const image = imageRows[0];

    // Delete from database
    await pool.execute('DELETE FROM gallery_images WHERE id = ?', [imageId]);

    // Delete file from filesystem
    const filePath = path.join(__dirname, '../public/images', image.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log('File deleted:', filePath);
    }

    console.log('Image deleted from database and filesystem:', imageId);

    res.json({ success: true, message: 'Image deleted successfully!' });
  } catch (error) {
    console.error('Error deleting image:', error);
    res.json({ success: false, message: 'Error deleting image' });
  }
});

// Get image details (for editing)
router.get('/api/:id', async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const imageId = req.params.id;

    const [imageRows] = await pool.execute(
      'SELECT * FROM gallery_images WHERE id = ?',
      [imageId]
    );

    if (imageRows.length === 0) {
      return res.status(404).json({ error: 'Image not found' });
    }

    res.json(imageRows[0]);
  } catch (error) {
    console.error('Error fetching image:', error);
    res.status(500).json({ error: 'Error fetching image' });
  }
});

// Get all images (API endpoint)
router.get('/api', async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const [images] = await pool.execute(
      'SELECT * FROM gallery_images WHERE is_active = TRUE ORDER BY created_at DESC'
    );

    res.json(images);
  } catch (error) {
    console.error('Error fetching images:', error);
    res.status(500).json({ error: 'Error fetching images' });
  }
});

// Public API endpoint for frontend gallery (no authentication required)
router.get('/public/api', async (req, res) => {
  try {
    const [images] = await pool.execute(
      'SELECT id, title, description, category, filename, created_at FROM gallery_images WHERE is_active = TRUE ORDER BY created_at DESC'
    );

    res.json(images);
  } catch (error) {
    console.error('Error fetching public gallery images:', error);
    res.status(500).json({ error: 'Error fetching images' });
  }
});

module.exports = router;
