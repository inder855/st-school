const FormData = require('form-data');
const fs = require('fs');
const http = require('http');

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

// Create temp image file
const tempImagePath = '/tmp/test-blog-upload.png';
fs.writeFileSync(tempImagePath, testImageData);

console.log('🖼️  Testing blog image upload...');

// Create form data
const form = new FormData();
form.append('title', 'Test Blog Post with Image');
form.append('content', 'This is a test blog post with an uploaded image.');
form.append('category', 'education');
form.append('author_name', 'Test Author');
form.append('status', 'published');
form.append('featured_image', fs.createReadStream(tempImagePath));

// Make POST request
const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/admin/blog/add',
  method: 'POST',
  headers: {
    ...form.getHeaders(),
    'Cookie': 'connect.sid=test' // This would need actual session cookie
  }
};

const req = http.request(options, (res) => {
  console.log('📊 Response status:', res.statusCode);
  console.log('📊 Response headers:', res.headers);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('📄 Response body:', data.substring(0, 200) + '...');
    
    // Check if image was uploaded
    const uploadDir = '/var/www/html/st-school/public/uploads/images';
    const files = fs.readdirSync(uploadDir);
    const blogImages = files.filter(file => file.startsWith('blog-'));
    
    console.log('📁 Blog images in uploads:', blogImages);
    
    if (blogImages.length > 0) {
      console.log('✅ Image upload successful!');
      console.log('📸 Latest image:', `/uploads/images/${blogImages[blogImages.length - 1]}`);
    } else {
      console.log('❌ No blog images found');
    }
    
    // Clean up
    fs.unlinkSync(tempImagePath);
  });
});

req.on('error', (error) => {
  console.error('❌ Request error:', error);
  fs.unlinkSync(tempImagePath);
});

form.pipe(req);

console.log('📤 Sending request...');
