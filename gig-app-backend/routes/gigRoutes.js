const express = require('express');
const router = express.Router();
const Gig = require('../models/Gig');
const auth = require('../middleware/authMiddleware');

// Create new gig (Protected)
router.post('/create', auth, async (req, res) => {
  try {
    const { title, description, category, price, duration, deliverables } = req.body;

    const gig = await Gig.create({
      title,
      description,
      category,
      price,
      duration,
      deliverables,
      creator: req.user.id
    });

    res.status(201).json(gig);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all gigs
router.get('/all', async (req, res) => {

  try {
    const gigs = await Gig.find()
      .populate('creator', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get nearby gigs
router.get('/nearby', async (req, res) => {
  try {
    const { latitude, longitude, maxDistance = 10000 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Location required' });
    }

    const gigs = await Gig.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: parseInt(maxDistance)
        }
      }
    })
    .populate('creator', 'name email')
    .limit(50);

    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get single gig by ID (ADD THIS)
router.get('/:id', async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate('creator', 'name email account_type');
    
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    
    res.json(gig);
  } catch (error) {
    console.error('Error fetching gig:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get gigs by creator (Protected)
router.get('/creator/my-gigs', auth, async (req, res) => {
  try {
    const gigs = await Gig.find({ creator: req.user.id })
      .sort({ createdAt: -1 });
    
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update gig (Protected)
router.put('/:id', auth, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    if (gig.creator.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedGig = await Gig.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedGig);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete gig (Protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    if (gig.creator.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await gig.deleteOne();
    res.json({ message: 'Gig deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
