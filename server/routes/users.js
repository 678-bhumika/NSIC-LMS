import express from 'express';
const router = express.Router();
import { becomeInstructor } from '../controllers/instructorController.js';
import { protect } from '../middleware/authMiddleware.js';

// This line defines the API endpoint for the "Apply Now" button
// It connects the URL '/api/users/become-instructor' to the 'becomeInstructor' function
router.route('/become-instructor').post(protect, becomeInstructor);

export default router;

