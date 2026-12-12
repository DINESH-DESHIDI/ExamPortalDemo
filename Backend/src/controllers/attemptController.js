const Exam = require("../models/Exam");
const ExamAttempt = require("../models/ExamAttempt");
const Submission = require("../models/Submission");
const Question = require("../models/Question");

const getAssignedExams = async (
    req,
    res
) => {
    try {
        const exams =
            await Exam.find({
                students: req.user._id,
                isPublished: true,
            })
                .populate(
                    "instructor",
                    "name email"
                )
                .select(
                    "-questions"
                );

        res.json(exams);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const startExam = async (
    req,
    res
) => {
    try {
        const exam =
            await Exam.findById(
                req.params.examId
            );

        if (!exam) {
            return res.status(404).json({
                message:
                    "Exam not found",
            });
        }

        const existingAttempt =
            await ExamAttempt.findOne({
                exam: exam._id,
                student: req.user._id,
            });

        if (existingAttempt) {
            return res.status(400).json({
                message:
                    "Exam already started",
            });
        }

        const attempt =
            await ExamAttempt.create({
                exam: exam._id,
                student: req.user._id,
                totalQuestions:
                    exam.questions.length,
            });

        exam.totalStudentsAppeared += 1;

        await exam.save();

        res.status(201).json(
            attempt
        );
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getExamQuestions =
    async (req, res) => {
        try {
            const exam =
                await Exam.findById(
                    req.params.examId
                ).populate(
                    "questions"
                );

            res.json(
                exam.questions
            );
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };

module.exports = {
    getAssignedExams,
    startExam,
    getExamQuestions,
};