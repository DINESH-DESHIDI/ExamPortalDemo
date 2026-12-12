const mongoose = require("mongoose");

const questionSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
      },

      description: {
        type: String,
        required: true,
      },

      difficulty: {
        type: String,
        enum: [
          "easy",
          "medium",
          "hard",
        ],
      },

      marks: {
        type: Number,
        default: 0,
      },

      languages: [String],

      sampleTestCases: [
        {
          input: String,
          output: String,
        },
      ],

      hiddenTestCases: [
        {
          input: String,
          output: String,
        },
      ],

      createdBy: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Question",
  questionSchema
);