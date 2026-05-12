const fs = require('fs');
const path = require('path');

// Create a simple test image (1x1 pixel PNG)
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

// Create test image file
const testImagePath = '/var/www/html/st-school/public/uploads/images/test-blog-image.png';
fs.writeFileSync(testImagePath, testImageData);

console.log('✅ Test blog image created:', testImagePath);
console.log('📏 Image size:', testImageData.length, 'bytes');

// Verify the file exists and has correct size
const stats = fs.statSync(testImagePath);
console.log('📋 File stats:', {
  size: stats.size,
  created: stats.birthtime,
  modified: stats.mtime
});

// List all images in uploads directory
const uploadDir = '/var/www/html/st-school/public/uploads/images';
const files = fs.readdirSync(uploadDir);
console.log('📁 Files in uploads directory:', files);
