
const Itinerary = require("../models/itinerary");
const Destination = require("../models/Destination");
const Activity = require("../models/Activity");

const generateItinerary = async (data) => {
    const {
        destination,
        title,
        startDate,
        endDate,
        numberOfTravelers = 1,
        budget,
        preferences = [],
    } = data;

    const destinationData = await Destination.findById(destination);

    if (!destinationData) {
        throw new Error("Destination not found");
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) {
        throw new Error("End date must be after start date");
    }

    const totalDays =
        Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    const activities = await Activity.find({
        destination,
    }).limit(totalDays * 3);

    const days = [];

    for (let i = 0; i < totalDays; i++) {
        const dayDate = new Date(start);
        dayDate.setDate(start.getDate() + i);

        const dayActivities = activities.slice(i * 3, i * 3 + 3);

        const estimatedCost = dayActivities.reduce(
            (total, activity) => total + (activity.price || 0),
            0
        );

        days.push({
            dayNumber: i + 1,
            date: dayDate,
            activities: dayActivities.map((activity) => activity._id),
            estimatedCost,
        });
    }

    const totalEstimatedCost = days.reduce(
        (total, day) => total + day.estimatedCost,
        0
    );

    return await Itinerary.create({
        destination,
        title: title || `${destinationData.name} Trip`,
        startDate: start,
        endDate: end,
        numberOfTravelers,
        budget,
        preferences,
        days,
        totalEstimatedCost,
    });
};

module.exports = {
    generateItinerary,
};
