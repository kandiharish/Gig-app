const express = require('express');
const Gig = require('../models/Gig');
const authenticate = require('../middleware/auth');

const router = express.Router();

// CREATE GIG (only logged in users)
router.post('/create', authenticate, async (req, res) => {
  try {
    const { title, description, category, price, duration, tags, images } = req.body;

    const gig = new Gig({
      title,
      description,
      category,
      price,
      duration,
      tags,
      images,
      creator_id: req.user.userId,
    });

    await gig.save();

    res.status(201).json({
      message: 'Gig created successfully',
      gig,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL GIGS
router.get('/all', async (req, res) => {
  try {
    const gigs = await Gig.find({ status: 'active' }).populate('creator_id', 'name email');
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET SINGLE GIG
router.get('/:id', async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate('creator_id', 'name email');
    if (!gig) return res.status(404).json({ message: 'Gig not found' });
    res.json(gig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE GIG (only creator)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    
    if (!gig) return res.status(404).json({ message: 'Gig not found' });
    if (gig.creator_id.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(gig, req.body);
    gig.updated_date = Date.now();
    await gig.save();

    res.json({ message: 'Gig updated', gig });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE GIG (only creator)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    
    if (!gig) return res.status(404).json({ message: 'Gig not found' });
    if (gig.creator_id.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Gig.findByIdAndDelete(req.params.id);
    res.json({ message: 'Gig deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
