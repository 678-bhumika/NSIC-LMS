import express from 'express';
const router = express.Router();
import {
  getCourses,
  getCourseById,
  seedCourses,
  enrollInCourse,
  getEnrolledCourseContent,
} from '../controllers/courseController.js';
import { protect } from '../middleware/authMiddleware.js';

// --- Public Routes ---
router.route('/').get(getCourses);
router.route('/seed').post(seedCourses);
router.route('/:id').get(getCourseById);

// --- Protected Routes for Students ---
router.route('/:id/enroll').post(protect, enrollInCourse);
router.route('/:id/content').get(protect, getEnrolledCourseContent);

export default router;

