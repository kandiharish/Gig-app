const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Gig = require('../models/Gig');
const protect = require('../middleware/authMiddleware');


// Create booking (Protected - Buyer only)
router.post('/create', protect, async (req, res) => {
  try {
    const { gigId, requirements, deliveryDate } = req.body;

    // Get gig details
    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Check if buyer is trying to book their own gig
    if (gig.creator.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot book your own gig' });
    }

    const booking = new Booking({
      gig: gigId,
      buyer: req.user._id,
      creator: gig.creator,
      price: gig.price,
      requirements,
      deliveryDate
    });

    const savedBooking = await booking.save();
    
    // Add booking to gig
    gig.bookings.push(savedBooking._id);
    await gig.save();

    const populatedBooking = await Booking.findById(savedBooking._id)
      .populate('gig', 'title category price')
      .populate('buyer', 'name email phone')
      .populate('creator', 'name email phone');

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get user's bookings (Protected)
router.get('/my-bookings', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ buyer: req.user._id })
      .populate('gig', 'title category price')
      .populate('creator', 'name email phone')
      .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get creator's received bookings (Protected)
router.get('/my-orders', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ creator: req.user._id })
      .populate('gig', 'title category price')
      .populate('buyer', 'name email phone')
      .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update booking status (Protected - Creator only)
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is the creator
    if (booking.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = status;
    await booking.save();

    const updatedBooking = await Booking.findById(booking._id)
      .populate('gig', 'title category price')
      .populate('buyer', 'name email phone')
      .populate('creator', 'name email phone');

    res.json(updatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Cancel booking (Protected - Buyer only)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is the buyer
    if (booking.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Can only cancel if pending or accepted
    if (!['pending', 'accepted'].includes(booking.status)) {
      return res.status(400).json({ message: 'Cannot cancel booking at this stage' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get single booking (Protected)
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('gig', 'title category price description')
      .populate('buyer', 'name email phone')
      .populate('creator', 'name email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is buyer or creator
    if (booking.buyer._id.toString() !== req.user._id.toString() &&
        booking.creator._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
