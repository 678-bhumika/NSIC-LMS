import Course from '../models/Course.js';
import User from '../models/User.js';

// @desc    Apply to become an instructor
// @route   POST /api/users/become-instructor
// @access  Private
const becomeInstructor = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.role = 'instructor';
    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Create a new course
// @route   POST /api/instructor/courses
// @access  Private/Instructor
const createCourse = async (req, res) => {
  const { title, description, duration } = req.body;
  
  const course = new Course({
    title,
    description,
    duration,
    instructor: req.user._id, // Link to the logged-in instructor
    instructorName: req.user.name,
    thumbnail: 'https://placehold.co/600x400/7C3AED/FFFFFF?text=New+Course', // Default thumbnail
    lectures: [], // Start with no lectures
  });

  try {
    const createdCourse = await course.save();
    res.status(201).json(createdCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get courses created by an instructor
// @route   GET /api/instructor/courses
// @access  Private/Instructor
const getMyCourses = async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.user._id });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export { becomeInstructor, createCourse, getMyCourses };
