const LiveClass = require("../models/LiveClass");
const { v4: uuidv4 } = require("uuid");

const getLiveClasses = async (req, res) => {
    try {
        const classes = await LiveClass.find().sort({ startTime: 1 });
        res.json({ success: true, liveClasses: classes });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

const createLiveClass = async (req, res) => {
    try {
        const { title, description, startTime, duration } = req.body;

        if (!title || !startTime) {
            return res.status(400).json({ success: false, message: "Title and Start Time are required" });
        }

        // Generate a random unique room name
        const roomName = `english-hub-${uuidv4().substring(0, 8)}-${Date.now()}`;

        const newClass = new LiveClass({
            title,
            description,
            startTime,
            duration: duration || 60,
            roomName,
            status: "scheduled"
        });

        await newClass.save();
        res.status(201).json({ success: true, message: "Live Class created", liveClass: newClass });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to create live class" });
    }
};

const updateLiveClass = async (req, res) => {
    try {
        const classId = req.params.id;
        const { title, description, startTime, duration, status } = req.body;

        const updatedClass = await LiveClass.findByIdAndUpdate(
            classId,
            { title, description, startTime, duration, status },
            { new: true }
        );

        if (!updatedClass) {
            return res.status(404).json({ success: false, message: "Class not found" });
        }

        res.json({ success: true, message: "Live Class updated", liveClass: updatedClass });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to update live class" });
    }
};

const deleteLiveClass = async (req, res) => {
    try {
        const classId = req.params.id;
        const deletedClass = await LiveClass.findByIdAndDelete(classId);
        
        if (!deletedClass) {
            return res.status(404).json({ success: false, message: "Class not found" });
        }

        res.json({ success: true, message: "Live Class deleted" });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to delete live class" });
    }
};

module.exports = {
    getLiveClasses,
    createLiveClass,
    updateLiveClass,
    deleteLiveClass
};
