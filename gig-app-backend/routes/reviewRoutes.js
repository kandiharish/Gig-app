const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Gig = require('../models/Gig');
const auth = require('../middleware/authMiddleware');

// Create review
router.post('/create', auth, async (req, res) => {
  try {
    const { gigId, rating, comment } = req.body;

    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Check if already reviewed
    const existingReview = await Review.findOne({
      gig: gigId,
      buyer: req.user._id
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You already reviewed this gig' });
    }

    const review = await Review.create({
      gig: gigId,
      buyer: req.user._id,
      creator: gig.creator,
      rating,
      comment
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get reviews for a gig
router.get('/gig/:gigId', async (req, res) => {
  try {
    const reviews = await Review.find({ gig: req.params.gigId })
      .populate('buyer', 'name')
      .sort({ createdAt: -1 });
    
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get reviews for a creator
router.get('/creator/:creatorId', async (req, res) => {
  try {
    const reviews = await Review.find({ creator: req.params.creatorId })
      .populate('buyer', 'name')
      .populate('gig', 'title')
      .sort({ createdAt: -1 });
    
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
