const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
    {
        exam: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Exam",
            required: true,
        },

        question: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question",
            required: true,
        },

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        attempt: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "ExamAttempt",
            required: true,
        },

        languageId: Number,

        sourceCode: String,

        output: String,

        expectedOutput: String,

        executionTime: Number,

        memory: Number,

        status: {
            type: String,
            enum: [
                "pending",
                "accepted",
                "wrong_answer",
                "runtime_error",
                "time_limit_exceeded",
                "compilation_error",
            ],
            default: "pending",
        },

        passedTestCases: {
            type: Number,
            default: 0,
        },

        totalTestCases: {
            type: Number,
            default: 0,
        },

        score: {
            type: Number,
            default: 0,
        },

        judge0Token: String,
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "Submission",
    submissionSchema
);