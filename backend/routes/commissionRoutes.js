import express from 'express';
import {
  createCommission,
  getMyCommissions,
  getReceivedCommissions,
  updateCommissionStatus,
} from '../controllers/commissionController.js';
import { protect, artist } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createCommission);

router.route('/my')
  .get(protect, getMyCommissions);

router.route('/received')
  .get(protect, artist, getReceivedCommissions);

router.route('/:id/status')
  .put(protect, artist, updateCommissionStatus);

export default router;
