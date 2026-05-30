const mongoose = require("mongoose");

const liveClassSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    roomName: {
        type: String,
        required: true,
        unique: true,
    },
    startTime: {
        type: Date,
        required: true,
    },
    duration: {
        type: Number, // In minutes
        default: 60,
    },
    status: {
        type: String,
        enum: ["scheduled", "live", "completed"],
        default: "scheduled",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("LiveClass", liveClassSchema);
