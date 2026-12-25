const mongoose = require('mongoose');

const transportSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Transport code is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    type: {
      type: String,
      enum: ['flight', 'train', 'bus'],
      required: true,
      lowercase: true,
      index: true,
    },
    provider: {
      type: String,
      required: true,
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
    origin: {
      type: String,
      required: true,
      trim: true,
    },
    destinationCity: {
      type: String,
      required: true,
      trim: true,
    },
    departureTime: {
      type: String,
      required: true,
      trim: true,
    },
    arrivalTime: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: String,
      required: true,
      trim: true,
    },
    travelClass: {
      type: String,
      default: 'Standard',
      trim: true,
    },
    stops: {
      type: Number,
      min: 0,
      default: 0,
    },
    price: {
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
    seatsAvailable: {
      type: Number,
      min: 0,
      default: 24,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Transport', transportSchema);
