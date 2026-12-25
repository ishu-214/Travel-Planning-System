const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Hotel slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: [true, 'Hotel name is required'],
      trim: true,
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true,
    },
    destinationSlug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: [
        'Luxury Hotel',
        'Boutique Hotel',
        'Resort & Spa',
        'Mountain Lodge',
        'Eco Resort',
        'City Hotel',
        'Overwater Villa',
        'Apartment Suite',
      ],
      default: 'City Hotel',
    },
    stars: {
      type: Number,
      min: 1,
      max: 5,
      default: 4,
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
    pricePerNight: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: 'USD',
      trim: true,
    },
    amenities: [
      {
        type: String,
        trim: true,
      },
    ],
    description: {
      type: String,
      trim: true,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    availableRooms: {
      type: Number,
      min: 0,
      default: 10,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Hotel', hotelSchema);
