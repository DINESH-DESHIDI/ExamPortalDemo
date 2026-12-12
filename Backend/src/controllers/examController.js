const Exam = require("../models/Exam");
const Question = require("../models/Question");
const createExam = async (req, res) => {
    try {
        const {
            title,
            description,
            questions,
            students,
            startTime,
            endTime,
            duration,
        } = req.body;

        const totalMarks =
            await Question.aggregate([
                {
                    $match: {
                        _id: {
                            $in: questions,
                        },
                    },
                },
                {
                    $group: {
                        _id: null,
                        total: {
                            $sum: "$marks",
                        },
                    },
                },
            ]);

        const exam = await Exam.create({
            title,
            description,
            instructor: req.user._id,
            questions,
            students,
            startTime,
            endTime,
            duration,
            totalMarks:
                totalMarks[0]?.total || 0,
        });

        res.status(201).json(exam);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getInstructorExams =
    async (req, res) => {
        try {
            const exams =
                await Exam.find({
                    instructor: req.user._id,
                })
                    .populate(
                        "questions",
                        "title difficulty"
                    )
                    .populate(
                        "students",
                        "name email"
                    );

            res.json(exams);
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

const getExam = async (req, res) => {
    try {
        const exam =
            await Exam.findById(
                req.params.id
            )
                .populate("questions")
                .populate(
                    "students",
                    "name email"
                );

        if (!exam) {
            return res.status(404).json({
                message: "Exam not found",
            });
        }

        res.json(exam);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const publishExam =
    async (req, res) => {
        try {
            const exam =
                await Exam.findById(
                    req.params.id
                );

            exam.isPublished = true;
            exam.status = "scheduled";
            exam.publishedAt = new Date();

            await exam.save();

            res.json({
                message:
                    "Exam published successfully",
            });
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

const deleteExam =
    async (req, res) => {
        try {
            await Exam.findByIdAndDelete(
                req.params.id
            );

            res.json({
                message:
                    "Exam deleted successfully",
            });
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

module.exports = {
    createExam,
    getInstructorExams,
    getExam,
    publishExam,
    deleteExam,
};