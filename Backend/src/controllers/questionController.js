const Question = require("../models/Question");
const createQuestion = async (req, res) => {
  try {
    const question = await Question.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find()
      .populate(
        "createdBy",
        "name email"
      );

    res.json(questions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getQuestion = async (req, res) => {
  try {
    const question =
      await Question.findById(
        req.params.id
      ).populate(
        "createdBy",
        "name email"
      );

    if (!question) {
      return res.status(404).json({
        message:
          "Question not found",
      });
    }

    res.json(question);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateQuestion = async (
  req,
  res
) => {
  try {
    const question =
      await Question.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(question);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteQuestion = async (
  req,
  res
) => {
  try {
    await Question.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Question deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createQuestion,
  getQuestions,
  getQuestion,
  updateQuestion,
  deleteQuestion,
};