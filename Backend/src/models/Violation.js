const mongoose = require("mongoose");

const violationSchema =
    new mongoose.Schema(
        {
            exam: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Exam",
                required: true,
            },

            student: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            },

            attempt: {
                type:
                    mongoose.Schema.Types.ObjectId,
                ref: "ExamAttempt",
            },

            type: {
                type: String,
                enum: [
                    "tab-switch",
                    "fullscreen-exit",
                    "copy-paste",
                    "right-click",
                ],
            },

            timestamp: {
                type: Date,
                default: Date.now,
            },
        },
        {
            timestamps: true,
        }
    );

module.exports = mongoose.model(
    "Violation",
    violationSchema
);