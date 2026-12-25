const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Destination slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
    },
    region: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['Beach', 'Mountain', 'City', 'Nature', 'Luxury', 'Culture'],
      required: true,
    },
    tagline: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 4.5,
    },
    reviewsCount: {
      type: Number,
      min: 0,
      default: 0,
    },
    priceFrom: {
      type: Number,
      required: true,
      min: 0,
    },
    recommendedDays: {
      type: Number,
      default: 5,
      min: 1,
    },
    bestTime: {
      type: String,
      trim: true,
    },
    currency: {
      type: String,
      trim: true,
      default: 'USD',
    },
    language: {
      type: String,
      trim: true,
    },
    climate: {
      type: String,
      trim: true,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    highlights: [
      {
        type: String,
        trim: true,
      },
    ],
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Destination', destinationSchema);
