const express = require("express");
const router = express.Router();

const {
  protect,
  authorize,
} = require(
  "../middleware/authMiddleware"
);

const {
  createQuestion,
  getQuestions,
  getQuestion,
  updateQuestion,
  deleteQuestion,
} = require(
  "../controllers/questionController"
);

router.post(
  "/",
  protect,
  authorize(
    "admin",
    "instructor"
  ),
  createQuestion
);

router.get(
  "/",
  protect,
  getQuestions
);

router.put(
  "/:id",
  protect,
  authorize(
    "admin",
    "instructor"
  ),
  updateQuestion
);

router.delete(
  "/:id",
  protect,
  authorize(
    "admin",
    "instructor"
  ),
  deleteQuestion
);

module.exports = router;