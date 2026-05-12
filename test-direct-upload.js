const fs = require('fs');
const path = require('path');

console.log('🧪 Testing direct image upload simulation...');

// Create a test image
const testImageData = Buffer.from([
  0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
  0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52, // IHDR chunk start
  0x00, 0x00, 0x00, 0x01, // Width: 1
  0x00, 0x00, 0x00, 0x01, // Height: 1
  0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, 0xC4, // Bit depth, color type, etc.
  0x89, 0x00, 0x00, 0x00, 0x0A, 0x49, 0x44, 0x41, // IDAT chunk start
  0x54, 0x08, 0x99, 0x01, 0x01, 0x01, 0x00, 0x00, // Compressed data
  0xFE, 0xFF, 0x00, 0x00, 0x00, 0x02, 0x00, 0x01, // More compressed data
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, // IEND chunk
  0xAE, 0x42, 0x60, 0x82  // IEND CRC
]);

// Simulate the upload process exactly as multer would do
const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
const filename = 'blog-' + uniqueSuffix + '.png';
const uploadPath = path.join(__dirname, 'public/uploads/images', filename);

console.log('📁 Upload path:', uploadPath);
console.log('📝 Filename:', filename);

try {
  // Write the file (simulating multer upload)
  fs.writeFileSync(uploadPath, testImageData);
  console.log('✅ File uploaded successfully!');
  
  // Verify the file exists
  const stats = fs.statSync(uploadPath);
  console.log('📊 File stats:', {
    size: stats.size,
    created: stats.birthtime
  });
  
  // Test database save
  const { pool } = require('./helpers/db');
  
  const testPost = {
    title: 'Test Blog with Uploaded Image',
    slug: 'test-blog-uploaded-image-' + uniqueSuffix,
    content: 'This is a test blog post with an uploaded image.',
    excerpt: 'Test blog post with image.',
    featured_image: `/uploads/images/${filename}`,
    category: 'education',
    author_name: 'Test Author',
    author_email: 'test@example.com',
    status: 'draft'
  };
  
  pool.execute(
    `INSERT INTO blog_posts (title, slug, content, excerpt, featured_image, category, author_name, author_email, status) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [testPost.title, testPost.slug, testPost.content, testPost.excerpt, testPost.featured_image, testPost.category, testPost.author_name, testPost.author_email, testPost.status]
  ).then(([result]) => {
    console.log('✅ Blog post saved to database!');
    console.log('📝 Post ID:', result.insertId);
    console.log('🖼️  Image path:', testPost.featured_image);
    
    // Verify it was saved
    return pool.execute('SELECT id, title, featured_image FROM blog_posts WHERE id = ?', [result.insertId]);
  }).then(([rows]) => {
    if (rows.length > 0) {
      console.log('✅ Verification successful:');
      console.log('   ID:', rows[0].id);
      console.log('   Title:', rows[0].title);
      console.log('   Image:', rows[0].featured_image);
    }
    
    console.log('🎯 Image upload and database save test COMPLETE!');
    process.exit(0);
  }).catch(err => {
    console.error('❌ Database error:', err);
    process.exit(1);
  });
  
} catch (error) {
  console.error('❌ Upload error:', error);
  process.exit(1);
}
