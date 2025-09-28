import User from '../models/User.js';
import Course from '../models/Course.js';

// @desc    Upgrade a user to an instructor role
// @route   POST /api/users/become-instructor
// @access  Private
const becomeInstructor = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      if (user.role === 'instructor') {
        return res.status(400).json({ message: 'User is already an instructor' });
      }
      user.role = 'instructor';
      const updatedUser = await user.save();
      res.json({
        message: 'Congratulations! You are now an instructor.',
        user: {
          _id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
        },
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error while updating user role.' });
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
    instructor: req.user._id,
    instructorName: req.user.name,
    thumbnail: 'https://placehold.co/600x400/8B5CF6/FFFFFF?text=New+Course',
    lectures: [],
  });

  try {
    const createdCourse = await course.save();
    res.status(201).json(createdCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get courses created by the logged-in instructor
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

