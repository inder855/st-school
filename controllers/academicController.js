// Academic Management Controller
const {
  getAllClassSchedules,
  addClassSchedule,
  getSchoolSettings,
  updateSchoolSettings
} = require('../helpers/database');

// Get class schedules
const getSchedules = async (req, res) => {
  try {
    const schedules = await getAllClassSchedules();
    res.render('admin/schedules', {
      title: 'Class Schedules Management',
      user: req.session.user,
      schedules,
      error: null
    });
  } catch (error) {
    console.error('Error getting schedules:', error);
    res.render('admin/schedules', {
      title: 'Class Schedules Management',
      user: req.session.user,
      schedules: [],
      error: 'Failed to load schedules'
    });
  }
};

// Add class schedule
const postAddSchedule = async (req, res) => {
  try {
    const scheduleData = req.body;
    await addClassSchedule(scheduleData);
    res.redirect('/admin/schedules');
  } catch (error) {
    console.error('Error adding schedule:', error);
    res.status(500).json({ error: 'Failed to add schedule' });
  }
};

// Get school settings
const getSettings = async (req, res) => {
  try {
    const settings = await getSchoolSettings();
    res.render('admin/settings', {
      title: 'School Settings',
      user: req.session.user,
      settings,
      message: null,
      error: null
    });
  } catch (error) {
    console.error('Error getting settings:', error);
    res.render('admin/settings', {
      title: 'School Settings',
      user: req.session.user,
      settings: null,
      error: 'Failed to load settings'
    });
  }
};

// Update school settings
const postUpdateSettings = async (req, res) => {
  try {
    const settingsData = req.body;

    // Handle file uploads
    if (req.files) {
      if (req.files.school_logo_file && req.files.school_logo_file[0]) {
        settingsData.school_logo = '/images/' + req.files.school_logo_file[0].filename;
      }
      if (req.files.playground_image_file && req.files.playground_image_file[0]) {
        settingsData.playground_image = '/images/' + req.files.playground_image_file[0].filename;
      }
    }

    await updateSchoolSettings(settingsData);
    const updatedSettings = await getSchoolSettings();
    res.render('admin/settings', {
      title: 'School Settings',
      user: req.session.user,
      settings: updatedSettings,
      message: 'Settings updated successfully!',
      error: null
    });
  } catch (error) {
    console.error('Error updating settings:', error);
    res.render('admin/settings', {
      title: 'School Settings',
      user: req.session.user,
      settings: await getSchoolSettings(),
      error: 'Failed to update settings',
      message: null
    });
  }
};

module.exports = {
  getSchedules,
  postAddSchedule,
  getSettings,
  postUpdateSettings
};