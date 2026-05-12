const frontendController = {};

// Home page (index.ejs is handled by main app.js)
frontendController.getHome = (req, res) => {
  res.render('index', { title: 'Home - ST School' });
};

// About page
frontendController.getAbout = (req, res) => {
  res.render('pages/about', { title: 'About Us - ST School' });
};

// Classes page
frontendController.getClasses = (req, res) => {
  res.render('pages/classes', { title: 'Classes - ST School' });
};

// Admission page
frontendController.getAdmission = (req, res) => {
  res.render('pages/admission', { title: 'Admission - ST School' });
};

// Gallery page
frontendController.getGallery = (req, res) => {
  res.render('pages/gallery', { title: 'Gallery - ST School' });
};

// Events page
frontendController.getEvents = (req, res) => {
  res.render('pages/events', { title: 'Events - ST School' });
};

// Teachers page
frontendController.getTeachers = (req, res) => {
  res.render('pages/teachers', { title: 'Teachers - ST School' });
};

// Contact page
frontendController.getContact = (req, res) => {
  res.render('pages/contact', { title: 'Contact - ST School' });
};

// Transport page
frontendController.getTransport = async (req, res) => {
  try {
    const { pool } = require('../helpers/db');
    
    // Get all buses with driver and conductor information
    const [buses] = await pool.execute(`
      SELECT 
        b.*,
        d.name as driver_name,
        d.phone as driver_phone,
        c.name as conductor_name,
        c.phone as conductor_phone
      FROM buses b
      LEFT JOIN transport_staff d ON b.driver_id = d.id
      LEFT JOIN transport_staff c ON b.conductor_id = c.id
      ORDER BY b.bus_number
    `);
    
    // Get transport staff statistics
    const [staffStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_staff,
        SUM(CASE WHEN designation = 'Driver' THEN 1 ELSE 0 END) as total_drivers,
        SUM(CASE WHEN designation = 'Conductor' THEN 1 ELSE 0 END) as total_conductors,
        SUM(CASE WHEN status = 'Active' THEN 1 ELSE 0 END) as active_staff
      FROM transport_staff
    `);
    
    // Get bus statistics
    const [busStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_buses,
        SUM(CASE WHEN status = 'Active' THEN 1 ELSE 0 END) as active_buses,
        SUM(CASE WHEN status = 'Maintenance' THEN 1 ELSE 0 END) as maintenance_buses,
        SUM(capacity) as total_capacity
      FROM buses
    `);
    
    res.render('pages/transport', { 
      title: 'Transport Services - ST School',
      buses: buses,
      staffStats: staffStats[0],
      busStats: busStats[0]
    });
  } catch (error) {
    console.error('Error fetching transport data:', error);
    res.render('pages/transport', { 
      title: 'Transport Services - ST School',
      buses: [],
      staffStats: { total_staff: 0, total_drivers: 0, total_conductors: 0, active_staff: 0 },
      busStats: { total_buses: 0, active_buses: 0, maintenance_buses: 0, total_capacity: 0 }
    });
  }
};

// Blog page with pagination
frontendController.getBlog = async (req, res) => {
  try {
    const { pool } = require('../helpers/db');
    
    // Pagination parameters
    const page = parseInt(req.query.page) || 1;
    const limit = 6; // 6 posts per page
    const offset = (page - 1) * limit;
    const category = req.query.category;
    
    // Build WHERE clause
    let whereClause = 'WHERE status = ?';
    let queryParams = ['published'];
    
    if (category) {
      whereClause += ' AND category = ?';
      queryParams.push(category);
    }
    
    // Get total count of published posts (with category filter if applicable)
    const [countResult] = await pool.execute(
      `SELECT COUNT(*) as total FROM blog_posts ${whereClause}`,
      queryParams
    );
    const totalPosts = countResult[0].total;
    const totalPages = Math.ceil(totalPosts / limit);
    
    // Fetch published blog posts with pagination (and category filter if applicable)
    const [posts] = await pool.execute(
      `SELECT * FROM blog_posts ${whereClause} ORDER BY published_at DESC LIMIT ? OFFSET ?`,
      [...queryParams, limit.toString(), offset.toString()]
    );
    
    // Get recent posts for sidebar (all published, not filtered by category)
    const [recentPosts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE status = ? ORDER BY published_at DESC LIMIT 5',
      ['published']
    );
    
    // Get categories for filter
    const [categories] = await pool.execute(
      'SELECT DISTINCT category FROM blog_posts WHERE status = ? ORDER BY category',
      ['published']
    );
    
    res.render('pages/blog', { 
      title: 'Blog - ST School',
      posts: posts,
      recentPosts: recentPosts,
      categories: categories.map(cat => cat.category),
      currentPage: page,
      totalPages: totalPages,
      totalPosts: totalPosts,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
      nextPage: page + 1,
      prevPage: page - 1,
      currentCategory: category || null
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.render('pages/blog', { 
      title: 'Blog - ST School',
      posts: [],
      recentPosts: [],
      categories: [],
      currentPage: 1,
      totalPages: 0,
      totalPosts: 0,
      hasNextPage: false,
      hasPrevPage: false,
      nextPage: 1,
      prevPage: 1
    });
  }
};

// Blog detail page
frontendController.getBlogDetail = async (req, res) => {
  try {
    const { pool } = require('../helpers/db');
    const { slug } = req.params;
    
    // Fetch the blog post by slug
    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE slug = ? AND status = ?',
      [slug, 'published']
    );
    
    if (posts.length === 0) {
      return res.status(404).render('pages/404', { title: 'Page Not Found - ST School' });
    }
    
    const post = posts[0];
    
    // Increment view count
    await pool.execute(
      'UPDATE blog_posts SET views = COALESCE(views, 0) + 1 WHERE id = ?',
      [post.id]
    );
    
    // Get related posts (same category, excluding current post)
    const [relatedPosts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE category = ? AND status = ? AND id != ? ORDER BY published_at DESC LIMIT 3',
      [post.category, 'published', post.id]
    );
    
    // Get recent posts for sidebar
    const [recentPosts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE status = ? ORDER BY published_at DESC LIMIT 5',
      ['published']
    );
    
    res.render('pages/blog-detail', { 
      title: `${post.title} - ST School`,
      post: post,
      relatedPosts: relatedPosts,
      recentPosts: recentPosts
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).render('pages/404', { title: 'Error - ST School' });
  }
};

module.exports = frontendController;
