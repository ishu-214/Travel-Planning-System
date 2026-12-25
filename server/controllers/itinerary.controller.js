
const Itinerary = require("../models/itinerary");
const { generateItinerary } = require("../services/itinerary.service");

const createItinerary = async (req, res, next) => {
    try {
        const itinerary = await generateItinerary(req.body);

        res.status(201).json({
            success: true,
            message: "Itinerary created successfully",
            data: itinerary,
        });
    } catch (error) {
        next(error);
    }
};

const getItineraries = async (req, res, next) => {
    try {
        const itineraries = await Itinerary.find()
            .populate("destination")
            .populate("days.activities");

        res.status(200).json({
            success: true,
            count: itineraries.length,
            data: itineraries,
        });
    } catch (error) {
        next(error);
    }
};

const getItineraryById = async (req, res, next) => {
    try {
        const itinerary = await Itinerary.findById(req.params.id)
            .populate("destination")
            .populate("days.activities");

        if (!itinerary) {
            return res.status(404).json({
                success: false,
                message: "Itinerary not found",
            });
        }

        res.status(200).json({
            success: true,
            data: itinerary,
        });
    } catch (error) {
        next(error);
    }
};

const updateItinerary = async (req, res, next) => {
    try {
        const itinerary = await Itinerary.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!itinerary) {
            return res.status(404).json({
                success: false,
                message: "Itinerary not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Itinerary updated successfully",
            data: itinerary,
        });
    } catch (error) {
        next(error);
    }
};

const deleteItinerary = async (req, res, next) => {
    try {
        const itinerary = await Itinerary.findByIdAndDelete(req.params.id);

        if (!itinerary) {
            return res.status(404).json({
                success: false,
                message: "Itinerary not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Itinerary deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createItinerary,
    getItineraries,
    getItineraryById,
    updateItinerary,
    deleteItinerary,
};
