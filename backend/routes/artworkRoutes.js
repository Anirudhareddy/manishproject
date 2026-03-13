import express from 'express';
import {
  getArtworks,
  getArtworkById,
  createArtwork,
  updateArtwork,
  deleteArtwork,
} from '../controllers/artworkController.js';
import { protect, artist, admin } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getArtworks)
  .post(protect, artist, upload.array('images', 5), createArtwork);

router.route('/:id')
  .get(getArtworkById)
  .put(protect, artist, upload.array('images', 5), updateArtwork)
  .delete(protect, deleteArtwork);

export default router;
