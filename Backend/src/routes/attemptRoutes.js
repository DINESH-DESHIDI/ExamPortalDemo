const express =
    require("express");

const router =
    express.Router();

const {
    protect,
    authorize,
} = require(
    "../middleware/authMiddleware"
);

const {
    getAssignedExams,
    startExam,
    getExamQuestions,
} = require(
    "../controllers/attemptController"
);

router.get(
    "/assigned",
    protect,
    authorize("student"),
    getAssignedExams
);

router.post(
    "/start/:examId",
    protect,
    authorize("student"),
    startExam
);

router.get(
    "/questions/:examId",
    protect,
    authorize("student"),
    getExamQuestions
);

module.exports = router;