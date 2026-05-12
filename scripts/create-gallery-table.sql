-- Gallery Management Table
CREATE TABLE IF NOT EXISTS gallery_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('campus', 'events', 'sports', 'academics') NOT NULL,
  filename VARCHAR(255) NOT NULL,
  original_filename VARCHAR(255) NOT NULL,
  file_size INT NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  uploaded_by VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE
);

-- Add indexes for better performance
CREATE INDEX idx_gallery_category ON gallery_images(category);
CREATE INDEX idx_gallery_active ON gallery_images(is_active);
CREATE INDEX idx_gallery_created_at ON gallery_images(created_at);

-- Insert some sample data (optional)
INSERT INTO gallery_images (title, description, category, filename, original_filename, file_size, mime_type, uploaded_by) VALUES
('Main Building', 'Our beautiful main school building', 'campus', 'campus-building.svg', 'campus-building.svg', 883, 'image/svg+xml', 'admin'),
('Playground', 'Spacious playground for sports activities', 'campus', 'playground-fun.svg', 'playground-fun.svg', 860, 'image/svg+xml', 'admin'),
('Annual Day', 'Annual day celebration 2025', 'events', 'gallery-dummy-1.svg', 'gallery-dummy-1.svg', 530, 'image/svg+xml', 'admin'),
('Sports Meet', 'Inter-school sports competition', 'sports', 'gallery-dummy-2.svg', 'gallery-dummy-2.svg', 557, 'image/svg+xml', 'admin'),
('Science Exhibition', 'Students showcase innovative projects', 'academics', 'gallery-dummy-3.svg', 'gallery-dummy-3.svg', 551, 'image/svg+xml', 'admin');
