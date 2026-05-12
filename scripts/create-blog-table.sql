-- Create blog_posts table
CREATE TABLE IF NOT EXISTS `blog_posts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) UNIQUE NOT NULL,
  `content` TEXT NOT NULL,
  `excerpt` TEXT,
  `featured_image` VARCHAR(255),
  `category` ENUM('education', 'events', 'achievements', 'announcements') DEFAULT 'education',
  `author_name` VARCHAR(255),
  `author_email` VARCHAR(255),
  `status` ENUM('draft', 'published', 'archived') DEFAULT 'draft',
  `views` INT DEFAULT 0,
  `meta_title` VARCHAR(255),
  `meta_description` TEXT,
  `published_at` TIMESTAMP NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create indexes for better performance
CREATE INDEX idx_blog_posts_category ON `blog_posts` (`category`);
CREATE INDEX idx_blog_posts_status ON `blog_posts` (`status`);
CREATE INDEX idx_blog_posts_published_at ON `blog_posts` (`published_at`);
CREATE INDEX idx_blog_posts_slug ON `blog_posts` (`slug`);

-- Insert sample blog posts
INSERT INTO `blog_posts` (`title`, `slug`, `content`, `excerpt`, `featured_image`, `category`, `author_name`, `author_email`, `status`, `views`, `published_at`) VALUES
('The Future of Education: Digital Learning in 2025', 'future-of-education-digital-learning-2025', 
'Exploring how technology is transforming traditional classrooms and preparing students for the digital age. Learn about our smart classroom initiatives and innovative teaching methods that are shaping the future of education at ST School.

Our commitment to digital learning includes:
- Interactive smart boards in every classroom
- Tablet-based learning for senior students
- Online assessment platforms
- Virtual lab simulations
- AI-powered personalized learning paths

Join us as we embrace the digital revolution in education!', 
'Exploring how technology is transforming traditional classrooms and preparing students for the digital age.', 
'/images/classes.jpg', 'education', 'Admin', 'admin@stschool.com', 'published', 245, '2025-03-25 10:00:00'),

('Annual Function 2025: A Grand Success', 'annual-function-2025-grand-success', 
'Our annual cultural function was a spectacular showcase of student talent, featuring dance performances, drama, and musical presentations that left everyone mesmerized.

The event featured:
- 15+ cultural performances
- Student-led orchestra
- Drama productions
- Art exhibition
- Parent participation programs

Thank you to all students, teachers, and parents who made this event memorable!', 
'Our annual cultural function was a spectacular showcase of student talent.', 
'/images/events.jpg', 'events', 'Admin', 'admin@stschool.com', 'published', 189, '2025-03-20 14:30:00'),

('Students Excel in Board Exams', 'students-excel-board-exams-2025', 
'Congratulations to our Class 10 and 12 students for achieving outstanding results in the board examinations with 95% pass rate and several students scoring above 90%.

Key achievements:
- 95% overall pass rate
- 12 students scored above 90%
- 28 students scored above 85%
- Perfect scores in Mathematics and Science
- District toppers in multiple subjects

We are proud of our students hard work and dedication!', 
'Congratulations to our Class 10 and 12 students for achieving outstanding results.', 
'/images/gallery-1.jpg', 'achievements', 'Admin', 'admin@stschool.com', 'published', 156, '2025-03-18 09:15:00');
