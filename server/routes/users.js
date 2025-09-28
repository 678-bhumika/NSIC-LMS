import express from 'express';
const router = express.Router();
import { becomeInstructor } from '../controllers/instructorController.js';
import { protect } from '../middleware/authMiddleware.js';

// This is a new file for user-specific actions beyond auth
router.route('/become-instructor').post(protect, becomeInstructor);

export default router;
