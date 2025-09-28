import express from 'express';
const router = express.Router();
import { createCourse, getMyCourses } from '../controllers/instructorController.js';
import { protect, isInstructor } from '../middleware/authMiddleware.js';

// All routes in this file are protected and require instructor role
router.use(protect, isInstructor);

router.route('/courses').post(createCourse).get(getMyCourses);

export default router;
