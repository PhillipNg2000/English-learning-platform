const mongoose = require(
    "mongoose"
);

const userSchema =
    new mongoose.Schema({
        email: {
            type: String,
            required: true,
            unique: true,
        },

        name: {
            type: String,
            default: function() {
                return this.email.split('@')[0];
            }
        },

        avatar: {
            type: String,
            default: ""
        },

        password: {
            type: String,
            required: true,
        },

        role: {
            type: String,
            enum: [
                "user",
                "admin",
            ],
            default: "user",
        },

        enrolledCourses: [
            {
                course: {
                    type:
                        mongoose.Schema.Types.ObjectId,

                    ref: "Course",
                },

                completedLessons: [
                    Number,
                ],
            },
        ],
    }, {
        timestamps: true,
    });

module.exports =
    mongoose.model(
        "User",
        userSchema
    );