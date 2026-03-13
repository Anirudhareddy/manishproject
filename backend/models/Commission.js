import mongoose from 'mongoose';

const commissionSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  artwork: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artwork',
  },
  message: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'completed', 'declined'],
    default: 'pending',
  },
  proposedPrice: {
    type: Number,
  }
}, { timestamps: true });

const Commission = mongoose.model('Commission', commissionSchema);
export default Commission;
