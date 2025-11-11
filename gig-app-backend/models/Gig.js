const mongoose = require('mongoose');

const gigSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, 
    required: true,
    enum: ['Design', 'Development', 'Marketing', 'Writing', 'Video', 'Music', 'All']
  },
  price: { 
    type: Number, 
    required: true 
  },
  duration: { 
    type: String, 
    required: true 
  },
  tags: [String],
  location: {
    type: {
      lat: Number,
      lng: Number,
      address: String
    },
    required: false
  },
  images: [String], // URLs of uploaded images
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'completed'],
    default: 'active'
  },
  views: {
    type: Number,
    default: 0
  },
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  bookings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking'
  }]
}, { 
  timestamps: true ,
  location: {
  type: {
    type: String,
    enum: ['Point'],
    default: 'Point'
  },
  coordinates: {
    type: [Number],
    default: [0, 0]
  },
  address: String
}

});
gigSchema.index({ location: '2dsphere' });


module.exports = mongoose.model('Gig', gigSchema);
