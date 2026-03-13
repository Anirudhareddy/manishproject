import Artwork from '../models/Artwork.js';

// @desc    Get all artworks (with optional category filtering)
// @route   GET /api/artworks
// @access  Public
export const getArtworks = async (req, res) => {
  try {
    const { category, keyword } = req.query;
    
    let query = {};
    if (category) {
      query.category = category;
    }
    if (keyword) {
      query.title = { $regex: keyword, $options: 'i' };
    }

    const artworks = await Artwork.find(query)
      .populate('artist', 'name profilePic')
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.json(artworks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single artwork
// @route   GET /api/artworks/:id
// @access  Public
export const getArtworkById = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id)
      .populate('artist', 'name bio profilePic email')
      .populate('category', 'name');

    if (artwork) {
      res.json(artwork);
    } else {
      res.status(404).json({ message: 'Artwork not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an artwork
// @route   POST /api/artworks
// @access  Private/Artist
export const createArtwork = async (req, res) => {
  try {
    const { title, description, price, category } = req.body;
    let images = [];
    
    // If multer processed files
    if (req.files && req.files.length > 0) {
      images = req.files.map(file => `/uploads/${file.filename}`);
    }

    const artwork = new Artwork({
      artist: req.user._id,
      title,
      description,
      price,
      category,
      images,
    });

    const createdArtwork = await artwork.save();
    res.status(201).json(createdArtwork);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an artwork
// @route   PUT /api/artworks/:id
// @access  Private/Artist
export const updateArtwork = async (req, res) => {
  try {
    const { title, description, price, category } = req.body;

    const artwork = await Artwork.findById(req.params.id);

    if (artwork) {
      // Check ownership
      if (artwork.artist.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to edit this artwork' });
      }

      artwork.title = title || artwork.title;
      artwork.description = description || artwork.description;
      artwork.price = price || artwork.price;
      artwork.category = category || artwork.category;

      if (req.files && req.files.length > 0) {
         const newImages = req.files.map(file => `/uploads/${file.filename}`);
         artwork.images = [...artwork.images, ...newImages];
      }

      const updatedArtwork = await artwork.save();
      res.json(updatedArtwork);
    } else {
      res.status(404).json({ message: 'Artwork not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an artwork
// @route   DELETE /api/artworks/:id
// @access  Private/Artist or Admin
export const deleteArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);

    if (artwork) {
       // Check ownership
       if (artwork.artist.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to delete this artwork' });
      }

      await artwork.deleteOne();
      res.json({ message: 'Artwork removed' });
    } else {
      res.status(404).json({ message: 'Artwork not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
