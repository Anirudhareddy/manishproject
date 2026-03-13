import mongoose from 'mongoose';

const artworkSchema = new mongoose.Schema({
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Category',
  },
  images: [{
    type: String,
    required: true,
  }],
  isSold: {
    type: Boolean,
    default: false,
  }
}, { timestamps: true });

const Artwork = mongoose.model('Artwork', artworkSchema);
export default Artwork;
