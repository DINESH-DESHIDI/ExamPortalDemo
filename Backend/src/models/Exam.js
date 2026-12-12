const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            default: "",
        },

        instructor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        questions: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Question",
            },
        ],

        students: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        examCode: {
            type: String,
            unique: true,
            sparse: true,
        },

        startTime: {
            type: Date,
            required: true,
        },

        endTime: {
            type: Date,
            required: true,
        },

        duration: {
            type: Number,
            required: true,
        },

        totalMarks: {
            type: Number,
            default: 0,
        },

        status: {
            type: String,
            enum: [
                "draft",
                "scheduled",
                "active",
                "completed",
                "cancelled",
            ],
            default: "draft",
        },

        isPublished: {
            type: Boolean,
            default: false,
        },

        publishedAt: {
            type: Date,
        },

        instructions: {
            type: String,
            default:
                "Enable Full Screen, do not switch tabs, and do not exit the exam window.",
        },

        maxTabSwitches: {
            type: Number,
            default: 2,
        },

        allowCopyPaste: {
            type: Boolean,
            default: false,
        },

        enableFullScreen: {
            type: Boolean,
            default: true,
        },

        autoSubmitOnViolation: {
            type: Boolean,
            default: true,
        },

        allowRightClick: {
            type: Boolean,
            default: false,
        },

        totalStudentsAppeared: {
            type: Number,
            default: 0,
        },

        totalSubmissions: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);
examSchema.index({
    instructor: 1,
});

examSchema.index({
    students: 1,
});

examSchema.index({
    startTime: 1,
});

module.exports = mongoose.model(
    "Exam",
    examSchema
);