
const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false,
        },

        destination: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Destination",
            required: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        startDate: {
            type: Date,
            required: true,
        },

        endDate: {
            type: Date,
            required: true,
        },

        numberOfTravelers: {
            type: Number,
            required: true,
            min: 1,
            default: 1,
        },

        budget: {
            type: Number,
            required: true,
            min: 0,
        },

        preferences: {
            type: [String],
            default: [],
        },

        days: {
            type: [
                {
                    dayNumber: Number,
                    date: Date,
                    activities: [
                        {
                            type: mongoose.Schema.Types.ObjectId,
                            ref: "Activity",
                        },
                    ],
                    estimatedCost: {
                        type: Number,
                        default: 0,
                    },
                },
            ],
            default: [],
        },

        totalEstimatedCost: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Itinerary", itinerarySchema);
