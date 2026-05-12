const { pool } = require('../../helpers/db');

// Blog CRUD Controller

// Get all blog posts
const getBlogPosts = async (req, res) => {
  try {
    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts ORDER BY created_at DESC'
    );
    
    const success = req.query.success || null;
    const error = req.query.error || null;
    
    res.render('admin/blog', {
      title: 'Blog Management - Admin',
      user: req.session.user,
      posts: posts,
      success: success,
      error: error,
      currentPage: 'blog'
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.render('admin/blog', {
      title: 'Blog Management - Admin',
      user: req.session.user,
      posts: [],
      error: 'Error fetching blog posts',
      currentPage: 'blog'
    });
  }
};

// Get add blog form
const getAddBlogPost = (req, res) => {
  res.render('admin/add-blog', {
    title: 'Add Blog Post - Admin',
    user: req.session.user,
    post: null,
    message: null,
    currentPage: 'blog'
  });
};

// Post add blog post
const postAddBlogPost = async (req, res) => {
  const { title, content, excerpt, category, author_name, author_email, status, meta_title, meta_description } = req.body || {};
  
  try {
    // Check if title exists
    if (!title) {
      return res.render('admin/add-blog', {
        title: 'Add Blog Post - Admin',
        user: req.session.user,
        post: null,
        message: 'Title is required',
        currentPage: 'blog'
      });
    }
    
    // Generate slug from title
    const slug = title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');

    // Handle featured image upload
    let featuredImage = null;
    if (req.file) {
      featuredImage = `/uploads/images/${req.file.filename}`;
    }

    const [result] = await pool.execute(
      `INSERT INTO blog_posts (title, slug, content, excerpt, featured_image, category, author_name, author_email, status, meta_title, meta_description, published_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title, 
        slug, 
        content || '', 
        excerpt || null, 
        featuredImage, 
        category || 'education', 
        author_name || null, 
        author_email || null, 
        status || 'draft', 
        meta_title || null, 
        meta_description || null, 
        status === 'published' ? new Date() : null
      ]
    );

    res.redirect('/admin/blog?success=Blog post created successfully');
  } catch (error) {
    console.error('Error creating blog post:', error);
    res.render('admin/add-blog', {
      title: 'Add Blog Post - Admin',
      user: req.session.user,
      post: null,
      message: 'Error creating blog post: ' + error.message,
      currentPage: 'blog'
    });
  }
};

// Get edit blog post
const getEditBlogPost = async (req, res) => {
  const { id } = req.params;
  
  try {
    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE id = ?',
      [id]
    );
    
    if (posts.length === 0) {
      return res.redirect('/admin/blog?error=Blog post not found');
    }
    
    res.render('admin/add-blog', {
      title: 'Edit Blog Post - Admin',
      user: req.session.user,
      post: posts[0],
      message: null,
      currentPage: 'blog'
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.redirect('/admin/blog?error=Error fetching blog post');
  }
};

// Post edit blog post
const postEditBlogPost = async (req, res) => {
  const { id } = req.params;
  const { title, content, excerpt, category, author_name, author_email, status, meta_title, meta_description } = req.body || {};
  
  try {
    // Check if title exists
    if (!title) {
      const [posts] = await pool.execute('SELECT * FROM blog_posts WHERE id = ?', [id]);
      return res.render('admin/add-blog', {
        title: 'Edit Blog Post - Admin',
        user: req.session.user,
        post: posts[0] || null,
        message: 'Title is required',
        currentPage: 'blog'
      });
    }
    
    // Generate slug from title
    const slug = title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');

    // Handle featured image upload
    let featuredImage = null;
    if (req.file) {
      featuredImage = `/uploads/images/${req.file.filename}`;
    }

    // Build update query dynamically
    let updateQuery = 'UPDATE blog_posts SET title = ?, slug = ?, content = ?, excerpt = ?, category = ?, author_name = ?, author_email = ?, status = ?, meta_title = ?, meta_description = ?, updated_at = CURRENT_TIMESTAMP';
    let updateParams = [
      title, 
      slug, 
      content || '', 
      excerpt || null, 
      category || 'education', 
      author_name || null, 
      author_email || null, 
      status || 'draft', 
      meta_title || null, 
      meta_description || null
    ];

    if (featuredImage) {
      updateQuery += ', featured_image = ?';
      updateParams.push(featuredImage);
    }

    updateQuery += ', published_at = ? WHERE id = ?';
    updateParams.push(status === 'published' ? new Date() : null, id);

    await pool.execute(updateQuery, updateParams);

    res.redirect('/admin/blog?success=Blog post updated successfully');
  } catch (error) {
    console.error('Error updating blog post:', error);
    const [posts] = await pool.execute('SELECT * FROM blog_posts WHERE id = ?', [id]);
    res.render('admin/add-blog', {
      title: 'Edit Blog Post - Admin',
      user: req.session.user,
      post: posts[0] || null,
      message: 'Error updating blog post: ' + error.message,
      currentPage: 'blog'
    });
  }
};

// Delete blog post
const deleteBlogPost = async (req, res) => {
  const { id } = req.params;
  
  try {
    await pool.execute('DELETE FROM blog_posts WHERE id = ?', [id]);
    res.redirect('/admin/blog?success=Blog post deleted successfully');
  } catch (error) {
    console.error('Error deleting blog post:', error);
    res.redirect('/admin/blog?error=Error deleting blog post');
  }
};

// Toggle blog post status
const toggleBlogPostStatus = async (req, res) => {
  const { id } = req.params;
  
  try {
    const [posts] = await pool.execute('SELECT status FROM blog_posts WHERE id = ?', [id]);
    
    if (posts.length === 0) {
      return res.redirect('/admin/blog?error=Blog post not found');
    }

    const currentStatus = posts[0].status;
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    
    await pool.execute(
      'UPDATE blog_posts SET status = ?, published_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [newStatus, newStatus === 'published' ? new Date() : null, id]
    );

    res.redirect('/admin/blog?success=Blog post status updated successfully');
  } catch (error) {
    console.error('Error toggling blog post status:', error);
    res.redirect('/admin/blog?error=Error updating blog post status');
  }
};

module.exports = {
  getBlogPosts,
  getAddBlogPost,
  postAddBlogPost,
  getEditBlogPost,
  postEditBlogPost,
  deleteBlogPost,
  toggleBlogPostStatus
};
