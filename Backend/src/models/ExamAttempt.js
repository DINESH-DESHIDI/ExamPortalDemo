const mongoose = require("mongoose");

const examAttemptSchema = new mongoose.Schema(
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

        startedAt: {
            type: Date,
            default: Date.now,
        },

        submittedAt: Date,

        status: {
            type: String,
            enum: [
                "started",
                "submitted",
                "auto-submitted",
            ],
            default: "started",
        },

        totalScore: {
            type: Number,
            default: 0,
        },

        totalQuestions: {
            type: Number,
            default: 0,
        },

        solvedQuestions: {
            type: Number,
            default: 0,
        },

        violationCount: {
            type: Number,
            default: 0,
        },

        isAutoSubmitted: {
            type: Boolean,
            default: false,
        },

        totalTimeTaken: {
            type: Number,
            default: 0,
        },

        tabSwitchCount: {
            type: Number,
            default: 0,
        },

        fullScreenViolations: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "ExamAttempt",
    examAttemptSchema
);