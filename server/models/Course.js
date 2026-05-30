const mongoose = require("mongoose");

const courseSchema =
    new mongoose.Schema({
        title: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        level: {
            type: String,
            required: true,
        },

        image: {
            type: String,
        },

        lessons: [
            {
                title: String,
                videoUrl: {
                    type: String,
                    default: "",
                },
                documentUrl: {
                    type: String,
                    default: "",
                },
            },
        ],
    });

module.exports = mongoose.model(
    "Course",
    courseSchema
);