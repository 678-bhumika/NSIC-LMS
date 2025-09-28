import Course from '../models/Course.js';
import User from '../models/User.js';

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find({});
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get single course by ID
// @route   GET /api/courses/:id
// @access  Public
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            res.json(course);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Seed initial courses (For development only)
// @route   POST /api/courses/seed
// @access  Public
const seedCourses = async (req, res) => {
  // NOTE: In a real app, this should be removed or protected.
  // The sample data is now included here to prevent errors.
  const coursesData = [
    {
      title: 'Introduction to Web Development',
      description: 'Learn the fundamentals of HTML, CSS, and JavaScript.',
      instructor: 'John Doe',
      duration: '8 Hours',
      thumbnail: 'https://placehold.co/600x400/3B82F6/FFFFFF?text=Web+Dev',
      lectures: [
          { title: 'HTML Basics', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
          { title: 'CSS Fundamentals', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
      ],
    },
  ];
  try {
    await Course.deleteMany({}); // Clear existing courses
    const createdCourses = await Course.insertMany(coursesData);
    res.status(201).json(createdCourses);
  } catch (error) {
    res.status(500).json({ message: 'Server Error seeding courses' });
  }
};

// @desc    Enroll the logged-in user in a course
// @route   POST /api/courses/:id/enroll
// @access  Private
const enrollInCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    const userId = req.user._id;

    const course = await Course.findById(courseId);
    const user = await User.findById(userId);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (user.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    user.enrolledCourses.push(courseId);
    await user.save();

    res.status(200).json({ message: 'Enrollment successful', enrolledCourses: user.enrolledCourses });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};


// @desc    Get course content for an enrolled user
// @route   GET /api/courses/:id/content
// @access  Private
const getEnrolledCourseContent = async (req, res) => {
  try {
    const courseId = req.params.id;
    const userId = req.user._id;

    // Find the user and check if the courseId is in their enrolledCourses array
    const user = await User.findOne({ _id: userId, enrolledCourses: courseId });

    if (!user) {
      return res.status(403).json({ message: 'Not authorized to view this course' });
    }

    // If the user is found, it means they are enrolled. Fetch the course content.
    const course = await Course.findById(courseId);
    if (!course) {
        return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};


export { 
    getCourses, 
    getCourseById, 
    seedCourses, 
    enrollInCourse, 
    getEnrolledCourseContent
};

