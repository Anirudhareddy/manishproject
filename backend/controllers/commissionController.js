import Commission from '../models/Commission.js';
import Artwork from '../models/Artwork.js';

// @desc    Create new commission/contact request
// @route   POST /api/commissions
// @access  Private/Customer
export const createCommission = async (req, res) => {
  try {
    const { artistId, artworkId, message, proposedPrice } = req.body;

    const commission = new Commission({
      customer: req.user._id,
      artist: artistId,
      artwork: artworkId,
      message,
      proposedPrice,
    });

    const createdCommission = await commission.save();
    res.status(201).json(createdCommission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's commissions (sent requests)
// @route   GET /api/commissions/my
// @access  Private
export const getMyCommissions = async (req, res) => {
  try {
    const commissions = await Commission.find({ customer: req.user._id })
      .populate('artist', 'name email profilePic')
      .populate('artwork', 'title images');
    res.json(commissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get artist's received commissions
// @route   GET /api/commissions/received
// @access  Private/Artist
export const getReceivedCommissions = async (req, res) => {
  try {
    const commissions = await Commission.find({ artist: req.user._id })
      .populate('customer', 'name email profilePic')
      .populate('artwork', 'title images')
      .sort({ createdAt: -1 });

    res.json(commissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update commission status
// @route   PUT /api/commissions/:id/status
// @access  Private/Artist
export const updateCommissionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const commission = await Commission.findById(req.params.id);

    if (commission) {
      if (commission.artist.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
         return res.status(401).json({ message: 'Not authorized to update this commission' });
      }

      commission.status = status || commission.status;
      const updatedCommission = await commission.save();
      
      // If accepted, maybe mark artwork as sold?
      if (status === 'completed' && commission.artwork) {
         const artwork = await Artwork.findById(commission.artwork);
         if (artwork) {
            artwork.isSold = true;
            await artwork.save();
         }
      }

      res.json(updatedCommission);
    } else {
      res.status(404).json({ message: 'Commission not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
