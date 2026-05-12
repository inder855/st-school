const express = require('express');
const router = express.Router();
const frontendController = require('../controllers/frontendController');

// Home page (index.ejs is handled by main app.js)
router.get('/', frontendController.getHome);

// Frontend pages
router.get('/about', frontendController.getAbout);
router.get('/classes', frontendController.getClasses);
router.get('/admission', frontendController.getAdmission);
router.get('/gallery', frontendController.getGallery);
router.get('/events', frontendController.getEvents);
router.get('/teachers', frontendController.getTeachers);
router.get('/contact', frontendController.getContact);
router.get('/transport', frontendController.getTransport);
router.get('/blog', frontendController.getBlog);
router.get('/blog/:slug', frontendController.getBlogDetail);

module.exports = router;
