const {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
  getAllNurseryStudents,
  addNurseryStudent
} = require('../../helpers/database');

// Get all students
const getStudents = async (req, res) => {
  try {
    const students = await getAllStudents();
    res.render('admin/students', {
      title: 'Students Management',
      user: req.session.user,
      students,
      error: null,
      currentPage: 'students'
    });
  } catch (error) {
    console.error('Error getting students:', error);
    res.render('admin/students', {
      title: 'Students Management',
      user: req.session.user,
      students: [],
      error: 'Failed to load students',
      currentPage: 'students'
    });
  }
};

// Add new student form
const getAddStudent = (req, res) => {
  res.render('admin/add-student', {
    title: 'Add New Student',
    user: req.session.user,
    error: null
  });
};

// Handle add student
const postAddStudent = async (req, res) => {
  try {
    const studentData = req.body;
    await addStudent(studentData);
    res.redirect('/admin/students');
  } catch (error) {
    console.error('Error adding student:', error);
    res.render('admin/add-student', {
      title: 'Add New Student',
      user: req.session.user,
      error: 'Failed to add student. Please try again.'
    });
  }
};

// Get nursery students
const getNursery = async (req, res) => {
  try {
    const students = await getAllNurseryStudents();
    res.render('admin/nursery', {
      title: 'Nursery Students (+12)',
      user: req.session.user,
      students,
      error: null,
      currentPage: 'nursery'
    });
  } catch (error) {
    console.error('Error getting nursery students:', error);
    res.render('admin/nursery', {
      title: 'Nursery Students (+12)',
      user: req.session.user,
      students: [],
      error: 'Failed to load nursery students',
      currentPage: 'nursery'
    });
  }
};

// Add nursery student
const postAddNurseryStudent = async (req, res) => {
  try {
    const studentData = req.body;
    await addNurseryStudent(studentData);
    res.redirect('/admin/nursery');
  } catch (error) {
    console.error('Error adding nursery student:', error);
    res.status(500).json({ error: 'Failed to add nursery student' });
  }
};

module.exports = {
  getStudents,
  getAddStudent,
  postAddStudent,
  getNursery,
  postAddNurseryStudent
};