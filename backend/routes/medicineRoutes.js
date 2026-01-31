import express from 'express';
import {
  getMedicines,
  addMedicine,
  deleteMedicine,
  logDoseTaken,
} from '../controllers/medicineController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All these routes are protected and require a user to be logged in
router.route('/')
  .get(protect, getMedicines)
  .post(protect, addMedicine);

router.route('/:id')
  .delete(protect, deleteMedicine);

router.route('/:id/log')
  .post(protect, logDoseTaken);
  
export default router;