const { pool } = require('../helpers/db');

const setupBlogTable = async () => {
  try {
    console.log('🔄 Setting up blog table...');

    // Create blog_posts table
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS blog_posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        content TEXT NOT NULL,
        excerpt TEXT,
        featured_image VARCHAR(255),
        category ENUM('education', 'events', 'achievements', 'announcements') DEFAULT 'education',
        author_name VARCHAR(255),
        author_email VARCHAR(255),
        status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
        views INT DEFAULT 0,
        meta_title VARCHAR(255),
        meta_description TEXT,
        published_at TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `;

    await pool.execute(createTableQuery);
    console.log('✅ Blog table created successfully');

    // Create indexes (MySQL doesn't support IF NOT EXISTS for indexes)
    try {
      await pool.execute('CREATE INDEX idx_blog_posts_category ON blog_posts (category)');
    } catch (e) { /* Index might already exist */ }
    
    try {
      await pool.execute('CREATE INDEX idx_blog_posts_status ON blog_posts (status)');
    } catch (e) { /* Index might already exist */ }
    
    try {
      await pool.execute('CREATE INDEX idx_blog_posts_published_at ON blog_posts (published_at)');
    } catch (e) { /* Index might already exist */ }
    
    try {
      await pool.execute('CREATE INDEX idx_blog_posts_slug ON blog_posts (slug)');
    } catch (e) { /* Index might already exist */ }
    
    console.log('✅ Indexes created successfully');

    // Insert sample data
    const samplePosts = [
      {
        title: 'The Future of Education: Digital Learning in 2025',
        slug: 'future-of-education-digital-learning-2025',
        content: 'Exploring how technology is transforming traditional classrooms and preparing students for the digital age. Learn about our smart classroom initiatives and innovative teaching methods that are shaping the future of education at ST School.\n\nOur commitment to digital learning includes:\n- Interactive smart boards in every classroom\n- Tablet-based learning for senior students\n- Online assessment platforms\n- Virtual lab simulations\n- AI-powered personalized learning paths\n\nJoin us as we embrace the digital revolution in education!',
        excerpt: 'Exploring how technology is transforming traditional classrooms and preparing students for the digital age.',
        featured_image: '/images/classes.jpg',
        category: 'education',
        author_name: 'Admin',
        author_email: 'admin@stschool.com',
        status: 'published',
        views: 245,
        published_at: new Date('2025-03-25 10:00:00')
      },
      {
        title: 'Annual Function 2025: A Grand Success',
        slug: 'annual-function-2025-grand-success',
        content: 'Our annual cultural function was a spectacular showcase of student talent, featuring dance performances, drama, and musical presentations that left everyone mesmerized.\n\nThe event featured:\n- 15+ cultural performances\n- Student-led orchestra\n- Drama productions\n- Art exhibition\n- Parent participation programs\n\nThank you to all students, teachers, and parents who made this event memorable!',
        excerpt: 'Our annual cultural function was a spectacular showcase of student talent.',
        featured_image: '/images/events.jpg',
        category: 'events',
        author_name: 'Admin',
        author_email: 'admin@stschool.com',
        status: 'published',
        views: 189,
        published_at: new Date('2025-03-20 14:30:00')
      },
      {
        title: 'Students Excel in Board Exams',
        slug: 'students-excel-board-exams-2025',
        content: 'Congratulations to our Class 10 and 12 students for achieving outstanding results in the board examinations with 95% pass rate and several students scoring above 90%.\n\nKey achievements:\n- 95% overall pass rate\n- 12 students scored above 90%\n- 28 students scored above 85%\n- Perfect scores in Mathematics and Science\n- District toppers in multiple subjects\n\nWe are proud of our students hard work and dedication!',
        excerpt: 'Congratulations to our Class 10 and 12 students for achieving outstanding results.',
        featured_image: '/images/gallery-1.jpg',
        category: 'achievements',
        author_name: 'Admin',
        author_email: 'admin@stschool.com',
        status: 'published',
        views: 156,
        published_at: new Date('2025-03-18 09:15:00')
      }
    ];

    for (const post of samplePosts) {
      await pool.execute(`
        INSERT IGNORE INTO blog_posts (title, slug, content, excerpt, featured_image, category, author_name, author_email, status, views, published_at) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        post.title, post.slug, post.content, post.excerpt, post.featured_image, 
        post.category, post.author_name, post.author_email, post.status, 
        post.views, post.published_at
      ]);
    }

    console.log('✅ Sample blog posts inserted successfully');
    console.log('📊 Blog setup completed!');

  } catch (error) {
    console.error('❌ Error setting up blog table:', error);
  } finally {
    process.exit(0);
  }
};

setupBlogTable();
