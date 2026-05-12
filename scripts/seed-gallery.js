const { pool } = require('../helpers/db');

const seedGalleryData = async () => {
  try {
    console.log('🌱 Seeding gallery data...');

    // Clear existing data
    await pool.execute('DELETE FROM gallery_images');
    console.log('🗑️ Cleared existing gallery data');

    // Static gallery images data
    const galleryImages = [
      {
        title: 'Main Building',
        description: 'Our beautiful main school building with modern architecture and spacious classrooms',
        category: 'campus',
        filename: 'campus-building.svg',
        original_filename: 'campus-building.svg',
        file_size: 883,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Playground Area',
        description: 'Spacious playground for sports activities and outdoor learning',
        category: 'campus',
        filename: 'playground-fun.svg',
        original_filename: 'playground-fun.svg',
        file_size: 860,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Annual Day Celebration',
        description: 'Annual day celebration 2025 with cultural performances and awards',
        category: 'events',
        filename: 'gallery-dummy-1.svg',
        original_filename: 'gallery-dummy-1.svg',
        file_size: 530,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Inter-School Sports Meet',
        description: 'Inter-school sports competition with various athletic events',
        category: 'sports',
        filename: 'gallery-dummy-2.svg',
        original_filename: 'gallery-dummy-2.svg',
        file_size: 557,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Science Exhibition',
        description: 'Students showcase innovative science projects and experiments',
        category: 'academics',
        filename: 'gallery-dummy-3.svg',
        original_filename: 'gallery-dummy-3.svg',
        file_size: 551,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Graduation Ceremony 2025',
        description: 'Batch 2025 graduation ceremony with proud graduates and parents',
        category: 'campus',
        filename: 'gallery-dummy-4.svg',
        original_filename: 'gallery-dummy-4.svg',
        file_size: 578,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Interactive Classroom Learning',
        description: 'Modern classroom sessions with smart boards and interactive teaching',
        category: 'academics',
        filename: 'gallery-dummy-5.svg',
        original_filename: 'gallery-dummy-5.svg',
        file_size: 562,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Library Study Sessions',
        description: 'Students reading and studying in our well-equipped library',
        category: 'academics',
        filename: 'gallery-dummy-6.svg',
        original_filename: 'gallery-dummy-6.svg',
        file_size: 585,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'School Transportation',
        description: 'Safe and comfortable school transportation facility for all students',
        category: 'campus',
        filename: 'school-transport.svg',
        original_filename: 'school-transport.svg',
        file_size: 842,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Gallery Hero Image',
        description: 'Welcome to our school gallery showcasing campus life and activities',
        category: 'campus',
        filename: 'gallery-hero.svg',
        original_filename: 'gallery-hero.svg',
        file_size: 912,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Teachers Hero Section',
        description: 'Dedicated teaching staff committed to educational excellence',
        category: 'academics',
        filename: 'teachers-hero.svg',
        original_filename: 'teachers-hero.svg',
        file_size: 895,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Events Hero Banner',
        description: 'School events and celebrations throughout the academic year',
        category: 'events',
        filename: 'events-hero-new.svg',
        original_filename: 'events-hero-new.svg',
        file_size: 928,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Contact Hero Image',
        description: 'Get in touch with us for admissions and inquiries',
        category: 'campus',
        filename: 'contact-hero.svg',
        original_filename: 'contact-hero.svg',
        file_size: 867,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Classes Hero Section',
        description: 'Comprehensive academic programs for all grade levels',
        category: 'academics',
        filename: 'classes-hero.svg',
        original_filename: 'classes-hero.svg',
        file_size: 903,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Admission Hero Banner',
        description: 'Join our prestigious institution for quality education',
        category: 'events',
        filename: 'admission-hero.svg',
        original_filename: 'admission-hero.svg',
        file_size: 889,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      },
      {
        title: 'Blog Hero Section',
        description: 'Latest news and updates from our school community',
        category: 'events',
        filename: 'blog-hero.svg',
        original_filename: 'blog-hero.svg',
        file_size: 915,
        mime_type: 'image/svg+xml',
        uploaded_by: 'admin'
      }
    ];

    // Insert all images
    const insertQuery = `
      INSERT INTO gallery_images (title, description, category, filename, original_filename, file_size, mime_type, uploaded_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    for (const image of galleryImages) {
      await pool.execute(insertQuery, [
        image.title,
        image.description,
        image.category,
        image.filename,
        image.original_filename,
        image.file_size,
        image.mime_type,
        image.uploaded_by
      ]);
    }

    console.log(`✅ Successfully seeded ${galleryImages.length} gallery images`);

    // Verify the data
    const [result] = await pool.execute('SELECT COUNT(*) as count FROM gallery_images');
    console.log(`📊 Total images in database: ${result[0].count}`);

    // Show category breakdown
    const [categories] = await pool.execute('SELECT category, COUNT(*) as count FROM gallery_images GROUP BY category');
    console.log('📋 Images by category:');
    categories.forEach(cat => {
      console.log(`   ${cat.category}: ${cat.count} images`);
    });

    console.log('🎉 Gallery data seeding completed!');

  } catch (error) {
    console.error('❌ Error seeding gallery data:', error);
  } finally {
    process.exit(0);
  }
};

// Run the seeding
seedGalleryData();
