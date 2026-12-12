const express = require("express");
const router = express.Router();

const {
    protect,
    authorize,
} = require("../middleware/authMiddleware");

const {
    createExam,
    getInstructorExams,
    getExam,
    publishExam,
    deleteExam,
} = require("../controllers/examController");

router.post(
    "/",
    protect,
    authorize("instructor"),
    createExam
);

router.get(
    "/",
    protect,
    authorize("instructor"),
    getInstructorExams
);

router.get(
    "/:id",
    protect,
    getExam
);

router.patch(
    "/:id/publish",
    protect,
    authorize("instructor"),
    publishExam
);

router.delete(
    "/:id",
    protect,
    authorize("instructor"),
    deleteExam
);

module.exports = router;