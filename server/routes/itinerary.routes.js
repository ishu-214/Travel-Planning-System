
const express = require("express");
const router = express.Router();

const {
    createItinerary,
    getItineraries,
    getItineraryById,
    updateItinerary,
    deleteItinerary,
} = require("../controllers/itinerary.controller");

router.post("/", createItinerary);
router.get("/", getItineraries);
router.get("/:id", getItineraryById);
router.put("/:id", updateItinerary);
router.delete("/:id", deleteItinerary);

module.exports = router;
